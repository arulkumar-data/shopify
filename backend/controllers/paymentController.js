// Payment controller – stubs ready for real integration
// POST /api/payment/create-stripe-session
exports.createStripeSession = async (req, res, next) => {
  try {
    // In production: use stripe.checkout.sessions.create(...)
    // Simulated response:
    res.json({
      success: true,
      sessionId: 'cs_test_' + Date.now(),
      url: `${process.env.FRONTEND_URL}/pages/order-success.html`,
      message: 'Stripe session created (test mode)'
    });
  } catch (error) { next(error); }
};

// POST /api/payment/create-razorpay-order
exports.createRazorpayOrder = async (req, res, next) => {
  try {
    // In production: use razorpay.orders.create(...)
    const { amount } = req.body;
    res.json({
      success: true,
      orderId: 'order_' + Date.now(),
      amount: amount * 100,  // paise
      currency: 'INR',
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_demo',
      message: 'Razorpay order created (test mode)'
    });
  } catch (error) { next(error); }
};

// POST /api/payment/verify
exports.verifyPayment = async (req, res, next) => {
  try {
    // In production: verify signature with Razorpay / Stripe webhook
    const { paymentId, orderId, method } = req.body;
    res.json({
      success: true,
      verified: true,
      paymentId: paymentId || 'pay_' + Date.now(),
      message: `${method || 'Payment'} verified successfully (test mode)`
    });
  } catch (error) { next(error); }
};
