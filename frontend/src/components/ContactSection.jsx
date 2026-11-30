import { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/brand';
import { PRODUCTS } from '../data/products';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function ContactSection({ selectedProduct, onNotify }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    product: selectedProduct || PRODUCTS[0].name,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Sync dropdown when user clicks "Enquire" on a specific product card/modal
  useEffect(() => {
    if (selectedProduct) {
      setFormData((prev) => ({
        ...prev,
        product: selectedProduct,
      }));
    }
  }, [selectedProduct]);

  const validate = () => {
    const nextErrors = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanedPhone = formData.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{10,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.product) {
      nextErrors.product = 'Please select a product or enquiry option.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters in your message.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmittedSuccess(false);

    if (!validate()) {
      onNotify?.({
        type: 'error',
        title: 'Check Form Details',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = `${API_BASE_URL}/api/enquiry`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        if (data.errors) {
          setErrors(data.errors);
        }
        throw new Error(
          data.message || 'Unable to submit enquiry right now. Please try WhatsApp or call us.'
        );
      }

      setSubmittedSuccess(true);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        product: PRODUCTS[0].name,
        message: '',
      });
      onNotify?.({
        type: 'success',
        title: 'Enquiry Sent Successfully',
        message:
          data.message ||
          'Thank you for contacting Vedas Ananda! Our wellness team will reply shortly.',
      });
    } catch (err) {
      onNotify?.({
        type: 'error',
        title: 'Submission Failed',
        message:
          err.message ||
          'Could not reach the server. Please call +91 9540042665 or message us on WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-sandalwood">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-turmeric-dark">
            Connect With Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
            Enquire &amp; Wellness Consultation
          </h2>
          <p className="text-charcoal-muted text-sm sm:text-base">
            Have a question about dosage, bulk orders, or personalized Ayurvedic care? Reach
            out directly or send us an enquiry.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Side: Contact Info Cards + Embedded Google Map */}
          <div className="lg:col-span-5 space-y-5">
            {/* Phone & WhatsApp Card */}
            <div className="rounded-2xl bg-white border border-turmeric/25 p-6 shadow-card space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-forest text-turmeric flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-turmeric-dark">
                    Call &amp; Consultation
                  </p>
                  <a
                    href={BRAND.phoneHref}
                    className="font-serif text-xl font-bold text-forest hover:text-turmeric-dark transition-colors block mt-0.5"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      'Hello Vedas Ananda, I would like to speak with your wellness team.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline mt-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat Directly on WhatsApp
                  </a>
                </div>
              </div>

              <div className="border-t border-turmeric/20 pt-4 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-turmeric-dark">
                    Email Addresses
                  </p>
                  <div className="space-y-1 mt-1">
                    {BRAND.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="block text-sm font-medium text-forest hover:text-turmeric-dark transition-colors break-all"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-turmeric/20 pt-4 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-turmeric-dark">
                    Wellness Center Hours
                  </p>
                  <p className="text-sm font-medium text-charcoal mt-0.5">{BRAND.hours}</p>
                </div>
              </div>
            </div>

            {/* Address & Google Maps Placeholder Card */}
            <div className="rounded-2xl bg-white border border-turmeric/25 overflow-hidden shadow-card">
              <div className="p-5 flex items-start gap-3.5 border-b border-turmeric/20">
                <MapPin className="w-5 h-5 text-turmeric-dark shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-turmeric-dark">
                    Visit Us
                  </p>
                  <p className="text-sm font-medium text-forest mt-0.5 leading-relaxed">
                    {BRAND.address}
                  </p>
                </div>
              </div>
              <div className="h-52 w-full bg-sandalwood-dark">
                <iframe
                  title="Vedas Ananda Wellness Center Gwalior Location"
                  src={BRAND.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right Side: Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white border border-turmeric/30 p-6 sm:p-10 shadow-soft space-y-5"
            >
              <div className="border-b border-turmeric/20 pb-4">
                <h3 className="font-serif text-2xl font-bold text-forest">
                  Send an Enquiry
                </h3>
                <p className="text-sm text-charcoal-muted mt-1">
                  Fill in your details below and our Ayurvedic advisor will get back to you.
                </p>
              </div>

              {submittedSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold">Thank you for reaching out!</p>
                    <p className="text-emerald-800 mt-0.5">
                      Your enquiry has been received. You may also call{' '}
                      <a href={BRAND.phoneHref} className="underline font-semibold">
                        {BRAND.phoneDisplay}
                      </a>{' '}
                      for immediate assistance.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Aarav Tiwari"
                    className={`w-full rounded-xl border px-4 py-3 text-sm bg-sandalwood/40 focus:bg-white focus:outline-none focus:ring-2 transition ${
                      errors.fullName
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-turmeric/35 focus:border-forest focus:ring-forest/15'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Phone / WhatsApp Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g., +91 98765 43210"
                    className={`w-full rounded-xl border px-4 py-3 text-sm bg-sandalwood/40 focus:bg-white focus:outline-none focus:ring-2 transition ${
                      errors.phone
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-turmeric/35 focus:border-forest focus:ring-forest/15'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border px-4 py-3 text-sm bg-sandalwood/40 focus:bg-white focus:outline-none focus:ring-2 transition ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-turmeric/35 focus:border-forest focus:ring-forest/15'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Product Interested In */}
                <div>
                  <label
                    htmlFor="product"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Product Interested In <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className={`w-full rounded-xl border px-4 py-3 text-sm bg-sandalwood/40 focus:bg-white focus:outline-none focus:ring-2 transition ${
                      errors.product
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-turmeric/35 focus:border-forest focus:ring-forest/15'
                    }`}
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="General Ayurvedic Consultation">
                      General Ayurvedic Consultation
                    </option>
                    <option value="Bulk / Wholesale Order">Bulk / Wholesale Order</option>
                  </select>
                  {errors.product && (
                    <p className="text-xs text-red-600 mt-1">{errors.product}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-forest mb-1.5"
                >
                  Your Message / Wellness Goal <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share the product quantity you are looking for, shipping city, or any health questions..."
                  className={`w-full rounded-xl border px-4 py-3 text-sm bg-sandalwood/40 focus:bg-white focus:outline-none focus:ring-2 transition ${
                    errors.message
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-turmeric/35 focus:border-forest focus:ring-forest/15'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-charcoal-muted">
                  Direct dispatch to{' '}
                  <span className="font-medium text-forest">{BRAND.emails[0]}</span>
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-forest text-sandalwood font-semibold text-sm sm:text-base hover:bg-forest-light disabled:opacity-70 disabled:cursor-not-allowed shadow-soft transition-all"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-turmeric" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-turmeric" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
