import { Router } from 'express';
import { body } from 'express-validator';
import { Order } from '../models/Order.js';
import { optionalAuth, protect, requireAdmin } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

const COUPON_RATES = {
  AUREUS10: 0.1,
  VIP20: 0.2,
};

// POST /api/orders/validate-coupon
router.post(
  '/validate-coupon',
  [body('code').trim().notEmpty().withMessage('Please enter a valid promo code.')],
  validateRequest,
  (req, res) => {
    const code = req.body.code.toUpperCase();
    const rate = COUPON_RATES[code];
    if (!rate) {
      return res.status(400).json({
        success: false,
        message: 'Invalid code. Try AUREUS10 for 10% off.',
      });
    }
    return res.json({
      success: true,
      code,
      discountRate: rate,
      message: `${code} applied: ${rate * 100}% off your order.`,
    });
  }
);

// POST /api/orders - Place order (guest or authenticated user)
router.post(
  '/',
  optionalAuth,
  [
    body('customerName').trim().notEmpty().withMessage('Customer name is required.'),
    body('mobileNumber').trim().notEmpty().withMessage('Mobile number is required.'),
    body('emailAddress').trim().isEmail().withMessage('Valid email is required.'),
    body('deliveryAddress').trim().notEmpty().withMessage('Delivery address is required.'),
    body('city').trim().notEmpty().withMessage('City is required.'),
    body('state').trim().notEmpty().withMessage('State is required.'),
    body('pinCode').trim().notEmpty().withMessage('PIN code is required.'),
    body('paymentMethod')
      .optional()
      .isIn(['upi', 'card', 'gateway', 'cod'])
      .withMessage('Invalid payment method.'),
    body('items')
      .isArray({ min: 1 })
      .withMessage('Order must include at least one item.'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const {
        customerName,
        mobileNumber,
        emailAddress,
        deliveryAddress,
        city,
        state,
        pinCode,
        paymentMethod = 'upi',
        couponCode = '',
        items,
      } = req.body;

      const normalizedItems = items.map((item) => ({
        productId: String(item.productId || item.id),
        name: String(item.name),
        meta: String(item.meta || ''),
        price: Number(item.price),
        quantity: Math.max(1, Number(item.quantity) || 1),
        image: String(item.image || ''),
      }));

      const subtotal = normalizedItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const upperCode = String(couponCode).trim().toUpperCase();
      const rate = COUPON_RATES[upperCode] || 0;
      const discount = Math.round(subtotal * rate * 100) / 100;
      const deliveryFee = subtotal > 0 && subtotal < 250 ? 25 : 0;
      const total = Math.max(0, Math.round((subtotal - discount + deliveryFee) * 100) / 100);

      const orderNumber = `#AUR-${Math.floor(1000 + Math.random() * 9000)}`;

      const order = await Order.create({
        orderNumber,
        user: req.user ? req.user._id : null,
        customerName,
        mobileNumber,
        emailAddress,
        deliveryAddress,
        city,
        state,
        pinCode,
        paymentMethod,
        couponCode: rate > 0 ? upperCode : '',
        items: normalizedItems,
        subtotal,
        discount,
        deliveryFee,
        total,
        status: 'Processing',
      });

      if (req.user) {
        req.user.cartItems = [];
        await req.user.save();
      }

      res.status(201).json({ success: true, order });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/orders - Authenticated user's orders or all orders for admin
router.get('/', protect, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/orders/:id/status - Admin update order status
router.patch(
  '/:id/status',
  protect,
  requireAdmin,
  [
    body('status')
      .isIn(['Processing', 'Shipped', 'Delivered', 'Cancelled'])
      .withMessage('Invalid order status.'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true, runValidators: true }
      );
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json({ success: true, order });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
