const express = require('express');
const router = express.Router();
const { createStripeSession, createRazorpayOrder, verifyPayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.post('/create-stripe-session', protect, createStripeSession);
router.post('/create-razorpay-order', protect, createRazorpayOrder);
router.post('/verify', protect, verifyPayment);

module.exports = router;
