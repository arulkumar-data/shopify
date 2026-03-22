const Coupon = require('../models/Coupon');

// POST /api/coupons/validate
exports.validateCoupon = async (req, res, next) => {
  try {
    const { code, cartTotal } = req.body;
    const coupon = await Coupon.findOne({ code: code.toUpperCase() });

    if (!coupon) {
      res.status(404);
      throw new Error('Coupon not found');
    }
    if (!coupon.isValid()) {
      res.status(400);
      throw new Error('Coupon is expired or no longer valid');
    }
    if (cartTotal < coupon.minPurchase) {
      res.status(400);
      throw new Error(`Minimum purchase of ₹${coupon.minPurchase} required`);
    }

    let discount = 0;
    if (coupon.discountType === 'percent') {
      discount = Math.round(cartTotal * coupon.value / 100);
    } else {
      discount = coupon.value;
    }

    res.json({
      code: coupon.code,
      discountType: coupon.discountType,
      value: coupon.value,
      discount,
      message: `Coupon applied! You save ₹${discount}`
    });
  } catch (error) { next(error); }
};

// POST /api/coupons  (admin)
exports.createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json(coupon);
  } catch (error) { next(error); }
};

// GET /api/coupons  (admin)
exports.getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (error) { next(error); }
};

// DELETE /api/coupons/:id  (admin)
exports.deleteCoupon = async (req, res, next) => {
  try {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ message: 'Coupon deleted' });
  } catch (error) { next(error); }
};
