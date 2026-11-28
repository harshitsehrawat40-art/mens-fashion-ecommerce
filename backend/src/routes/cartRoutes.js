import { Router } from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();
router.use(protect);

// GET /api/cart - Get user's cart & wishlist
router.get('/', (req, res) => {
  res.json({
    success: true,
    cartItems: req.user.cartItems,
    wishlistIds: req.user.wishlistIds,
  });
});

// PUT /api/cart - Replace/sync cart items for authenticated user
router.put(
  '/',
  [body('cartItems').isArray().withMessage('cartItems must be an array.')],
  validateRequest,
  async (req, res, next) => {
    try {
      req.user.cartItems = req.body.cartItems.map((item) => ({
        productId: String(item.productId || item.id),
        name: String(item.name),
        meta: String(item.meta || 'Size: L • Obsidian'),
        price: Number(item.price),
        quantity: Math.max(1, Number(item.quantity) || 1),
        image: String(item.image || ''),
      }));
      await req.user.save();
      res.json({ success: true, cartItems: req.user.cartItems });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/cart/wishlist/:productId - Toggle wishlist item
router.post('/wishlist/:productId', async (req, res, next) => {
  try {
    const pid = req.params.productId;
    const exists = req.user.wishlistIds.includes(pid);
    req.user.wishlistIds = exists
      ? req.user.wishlistIds.filter((id) => id !== pid)
      : [...req.user.wishlistIds, pid];
    await req.user.save();
    res.json({ success: true, wishlistIds: req.user.wishlistIds });
  } catch (err) {
    next(err);
  }
});

export default router;
