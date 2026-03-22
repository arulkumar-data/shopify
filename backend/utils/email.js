const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

const sendOrderConfirmation = async (to, order) => {
  try {
    const transporter = createTransporter();
    const itemsHtml = order.orderItems.map(i =>
      `<tr><td style="padding:8px;border-bottom:1px solid #eee">${i.name}</td><td style="padding:8px;border-bottom:1px solid #eee">x${i.quantity}</td><td style="padding:8px;border-bottom:1px solid #eee">₹${i.price}</td></tr>`
    ).join('');

    await transporter.sendMail({
      from: '"ShopZone" <noreply@shopzone.com>',
      to,
      subject: `Order Confirmed #${order._id.toString().slice(-8).toUpperCase()}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:30px;border-radius:12px">
          <h1 style="color:#6c5ce7">🎉 Order Confirmed!</h1>
          <p>Thank you for your purchase. Your order has been placed successfully.</p>
          <table style="width:100%;border-collapse:collapse;margin:20px 0">
            <thead><tr style="background:#6c5ce7;color:white"><th style="padding:10px">Item</th><th style="padding:10px">Qty</th><th style="padding:10px">Price</th></tr></thead>
            <tbody>${itemsHtml}</tbody>
          </table>
          <p style="font-size:18px;font-weight:bold">Total: ₹${order.totalPrice}</p>
          <p>Payment: ${order.paymentMethod.toUpperCase()}</p>
          <p style="color:#888;font-size:12px">Order ID: ${order._id}</p>
        </div>
      `
    });
    console.log('📧 Order confirmation email sent to', to);
  } catch (error) {
    console.log('📧 Email send failed (non-critical):', error.message);
  }
};

const sendShippingUpdate = async (to, order) => {
  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: '"ShopZone" <noreply@shopzone.com>',
      to,
      subject: `Your Order Has Been Shipped! #${order._id.toString().slice(-8).toUpperCase()}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:30px;border-radius:12px">
          <h1 style="color:#6c5ce7">📦 Order Shipped!</h1>
          <p>Your order is on its way!</p>
          ${order.trackingNumber ? `<p><strong>Tracking Number:</strong> ${order.trackingNumber}</p>` : ''}
          <p>Status: <strong>${order.status.toUpperCase()}</strong></p>
          <p style="color:#888;font-size:12px">Order ID: ${order._id}</p>
        </div>
      `
    });
    console.log('📧 Shipping update email sent to', to);
  } catch (error) {
    console.log('📧 Email send failed (non-critical):', error.message);
  }
};

module.exports = { sendOrderConfirmation, sendShippingUpdate };
