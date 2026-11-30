const nodemailer = require('nodemailer');

/**
 * Creates a Nodemailer transporter using environment variables.
 * Returns null if SMTP credentials are not configured yet (graceful local mode).
 */
function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port: Number(SMTP_PORT) || 465,
    secure: SMTP_SECURE !== 'false',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

/**
 * Escapes HTML special characters to prevent injection in email templates.
 */
function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates incoming enquiry payload from the frontend form.
 */
function validateEnquiry({ fullName, phone, email, product, message }) {
  const errors = {};

  if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const cleanedPhone = typeof phone === 'string' ? phone.replace(/[\s\-()]/g, '') : '';
  if (!cleanedPhone || !/^\+?[0-9]{10,15}$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!product || typeof product !== 'string' || product.trim().length === 0) {
    errors.product = 'Please select a product or enquiry topic.';
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * POST /api/enquiry
 * Handles customer enquiries without a database — dispatches via Nodemailer
 * when SMTP credentials are configured, or logs cleanly in sandbox mode.
 */
async function submitEnquiry(req, res) {
  try {
    const { fullName, phone, email, product, message } = req.body || {};

    const { isValid, errors } = validateEnquiry({
      fullName,
      phone,
      email,
      product,
      message,
    });

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields and try again.',
        errors,
      });
    }

    const sanitized = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      product: product.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    const transporter = createTransporter();
    const recipients =
      process.env.ENQUIRY_TO_EMAILS || 'vedasananda@gmail.com,vedasnanda95@gmail.com';
    const fromName = process.env.SMTP_FROM_NAME || 'Vedas Ananda Wellness';

    if (transporter) {
      await transporter.sendMail({
        from: `"${fromName}" <${process.env.SMTP_USER}>`,
        to: recipients,
        replyTo: sanitized.email,
        subject: `New Ayurvedic Enquiry: ${sanitized.product} — ${sanitized.fullName}`,
        text: [
          'New Website Enquiry — Vedas Ananda',
          '--------------------------------------',
          `Full Name : ${sanitized.fullName}`,
          `Phone     : ${sanitized.phone}`,
          `Email     : ${sanitized.email}`,
          `Product   : ${sanitized.product}`,
          `Submitted : ${sanitized.submittedAt}`,
          '',
          'Message:',
          sanitized.message,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5dfd5; border-radius: 12px; overflow: hidden;">
            <div style="background-color: #1B4332; color: #FAF7F2; padding: 20px 24px;">
              <h2 style="margin: 0; font-size: 20px;">Vedas Ananda — New Customer Enquiry</h2>
              <p style="margin: 4px 0 0; color: #D4A373; font-size: 13px;">Pure Ayurveda, Timeless Wellness</p>
            </div>
            <div style="padding: 24px; background-color: #FAF7F2; color: #1F2937;">
              <p style="margin-top: 0;">You have received a new enquiry from the website:</p>
              <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
                <tr><td style="padding: 8px 0; font-weight: bold; width: 130px;">Full Name:</td><td style="padding: 8px 0;">${escapeHtml(sanitized.fullName)}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td style="padding: 8px 0;">${escapeHtml(sanitized.phone)}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td style="padding: 8px 0;">${escapeHtml(sanitized.email)}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Interested In:</td><td style="padding: 8px 0; color: #1B4332; font-weight: bold;">${escapeHtml(sanitized.product)}</td></tr>
              </table>
              <div style="background: #ffffff; border-left: 4px solid #D4A373; padding: 14px 16px; border-radius: 6px;">
                <p style="margin: 0 0 6px; font-weight: bold; font-size: 13px; color: #1B4332;">Message:</p>
                <p style="margin: 0; white-space: pre-line; line-height: 1.5;">${escapeHtml(sanitized.message)}</p>
              </div>
            </div>
          </div>
        `,
      });

      return res.status(200).json({
        success: true,
        deliveryMode: 'smtp',
        message:
          'Thank you for reaching out to Vedas Ananda! Our Ayurvedic wellness team has received your enquiry and will contact you shortly.',
      });
    }

    // Fallback when SMTP credentials are not yet configured in .env
    console.log('\n📩 [Vedas Ananda Enquiry Received - Sandbox Mode]');
    console.log(JSON.stringify(sanitized, null, 2));
    console.log(
      'ℹ️  Add SMTP_USER and SMTP_PASS in server/.env to enable live email dispatch.\n'
    );

    return res.status(200).json({
      success: true,
      deliveryMode: 'sandbox',
      message:
        'Thank you for contacting Vedas Ananda! Your enquiry has been received and our team will reach out shortly.',
    });
  } catch (error) {
    console.error('❌ Error processing enquiry:', error);
    return res.status(500).json({
      success: false,
      message:
        'We encountered a temporary issue sending your enquiry. Please call us at +91 9540042665 or message us on WhatsApp.',
    });
  }
}

module.exports = {
  submitEnquiry,
};
