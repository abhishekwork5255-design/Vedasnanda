/**
 * Vedas Ananda — Express API Server (Database-Free)
 * -----------------------------------------------------------------------------
 * Handles contact/product enquiry submissions via POST /api/enquiry.
 *
 * Where to add your email / API credentials:
 * 1. Create a `.env` file inside `server/` (you can copy `server/.env.example`).
 * 2. Set `SMTP_USER` (e.g., vedasananda@gmail.com) and `SMTP_PASS` (Gmail App Password).
 * 3. Update `ENQUIRY_TO_EMAILS` with the inbox(es) that should receive enquiries.
 *    (If you prefer Resend, SendGrid, or Mailgun instead of SMTP, replace the
 *     Nodemailer block inside `server/controllers/enquiryController.js`.)
 * -----------------------------------------------------------------------------
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 5001;

// Parse comma-separated allowed origins from .env
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no Origin header (e.g., curl, Postman, server-to-server)
      // or origins explicitly listed in CLIENT_ORIGIN
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked request from origin: ${origin}`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '100kb' }));

// Health check endpoint to verify frontend <-> backend connectivity
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'Vedas Ananda Enquiry API',
    smtpConfigured: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
    timestamp: new Date().toISOString(),
  });
});

// Mount enquiry API routes
app.use('/api', enquiryRoutes);

// 404 handler for unknown API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.message);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`🌿 Vedas Ananda API server running at http://localhost:${PORT}`);
  console.log(`   Allowed CORS origin(s): ${allowedOrigins.join(', ')}`);
  console.log(
    `   SMTP email dispatch: ${
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? 'CONFIGURED'
        : 'SANDBOX MODE (set SMTP_USER & SMTP_PASS in server/.env to enable live email)'
    }`
  );
});
