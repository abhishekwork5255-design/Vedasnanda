const express = require('express');
const { submitEnquiry } = require('../controllers/enquiryController');

const router = express.Router();

// POST /api/enquiry — Receive and process customer enquiry form submissions
router.post('/enquiry', submitEnquiry);

module.exports = router;
