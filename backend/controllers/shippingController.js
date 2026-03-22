// POST /api/shipping/calculate
exports.calculateShipping = async (req, res, next) => {
  try {
    const { cartTotal, zone = 'domestic' } = req.body;

    // Free shipping for orders above ₹999
    if (cartTotal >= 999) {
      return res.json({ shippingCost: 0, method: 'Free Shipping', estimatedDays: '5-7 business days' });
    }

    const rates = {
      local: { cost: 49, days: '2-3 business days' },
      domestic: { cost: 99, days: '5-7 business days' },
      international: { cost: 499, days: '10-15 business days' }
    };

    const rate = rates[zone] || rates.domestic;
    res.json({
      shippingCost: rate.cost,
      method: `${zone.charAt(0).toUpperCase() + zone.slice(1)} Shipping`,
      estimatedDays: rate.days
    });
  } catch (error) { next(error); }
};
