const express = require('express');
const router = express.Router();
const { validateCoupon, createCoupon, getCoupons, deleteCoupon } = require('../controllers/couponController');
const { protect, isAdmin } = require('../middleware/auth');

router.post('/validate', protect, validateCoupon);
router.post('/', protect, isAdmin, createCoupon);
router.get('/', protect, isAdmin, getCoupons);
router.delete('/:id', protect, isAdmin, deleteCoupon);

module.exports = router;
