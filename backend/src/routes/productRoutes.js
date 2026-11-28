import { Router } from 'express';
import { body } from 'express-validator';
import mongoose from 'mongoose';
import { Product } from '../models/Product.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

// GET /api/products - Filter, sort, and search products
router.get('/', async (req, res, next) => {
  try {
    const {
      category,
      brand,
      size,
      color,
      minRating,
      maxPrice,
      search,
      sort = 'newest',
      newArrivals,
    } = req.query;

    const filter = {};
    if (category) {
      filter.category = { $in: String(category).split(',') };
    }
    if (brand) {
      filter.brand = { $in: String(brand).split(',') };
    }
    if (size) {
      filter.sizes = size;
    }
    if (color) {
      filter.colors = color;
    }
    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }
    if (maxPrice) {
      filter.price = { $lte: Number(maxPrice) };
    }
    if (newArrivals === 'true') {
      filter.isNewArrival = true;
    }
    if (search && String(search).trim()) {
      const regex = new RegExp(String(search).trim(), 'i');
      filter.$or = [{ name: regex }, { brand: regex }, { category: regex }];
    }

    const sortMap = {
      'price-asc': { price: 1 },
      'price-desc': { price: -1 },
      popular: { popularity: -1 },
      bestselling: { bestseller: -1 },
      newest: { newest: -1, createdAt: -1 },
    };
    const sortQuery = sortMap[sort] || sortMap.newest;

    const products = await Product.find(filter).sort(sortQuery);
    res.json({ success: true, count: products.length, products });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:idOrSlug - Single product
router.get('/:idOrSlug', async (req, res, next) => {
  try {
    const key = req.params.idOrSlug;
    const query = mongoose.isValidObjectId(key)
      ? { $or: [{ _id: key }, { slug: key }] }
      : { slug: key };

    const product = await Product.findOne(query);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    return res.json({ success: true, product });
  } catch (err) {
    return next(err);
  }
});

// POST /api/products - Create SKU (Admin)
router.post(
  '/',
  protect,
  requireAdmin,
  [
    body('name').trim().notEmpty().withMessage('Product name is required.'),
    body('sku').trim().notEmpty().withMessage('SKU is required.'),
    body('category').trim().notEmpty().withMessage('Category is required.'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a non-negative number.'),
    body('stockCount')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Stock count must be a non-negative integer.'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const {
        name,
        sku,
        category,
        price,
        originalPrice,
        brand,
        colors,
        sizes,
        stockCount,
        image,
        description,
      } = req.body;

      const slug =
        req.body.slug ||
        `${name}-${sku}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');

      const product = await Product.create({
        slug,
        sku: sku.toUpperCase(),
        name,
        brand: brand || 'AUREUS MAINLINE',
        category,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : Math.round(Number(price) * 1.15),
        discount: req.body.discount || '-15%',
        colors: Array.isArray(colors) ? colors : [colors || 'Obsidian'],
        sizes: Array.isArray(sizes) ? sizes : ['S', 'M', 'L', 'XL'],
        stockCount: stockCount !== undefined ? Number(stockCount) : 18,
        image:
          image ||
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAZKD3a7zhRIjM2W47KQE5-FGaAh2x4Z9OUwOgGiB1W4a5gNZlJPs-TEooI7yZRvY54Sbue8Z2tl0rn6UXFmsx_1JTlYJekZXEdPUQ98otA5tTh3pvnf1wAzI7nhc2vqp7oeh2a_aezXncE1f0QTF24Y03Mg-Lmw-IYD6rxPRkbaRqMTdBp-q1xWTEKEck7tjDXSs5Gg7d3wi7raPg6V2RMY_E0RaeJxOh9eJ0u8fWQ',
        description: description || undefined,
      });

      res.status(201).json({ success: true, product });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/products/:idOrSlug - Update SKU (Admin)
router.put('/:idOrSlug', protect, requireAdmin, async (req, res, next) => {
  try {
    const key = req.params.idOrSlug;
    const query = mongoose.isValidObjectId(key)
      ? { $or: [{ _id: key }, { slug: key }, { sku: key.toUpperCase() }] }
      : { $or: [{ slug: key }, { sku: key.toUpperCase() }] };

    const product = await Product.findOneAndUpdate(query, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    return res.json({ success: true, product });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/products/:idOrSlug - Delete SKU (Admin)
router.delete('/:idOrSlug', protect, requireAdmin, async (req, res, next) => {
  try {
    const key = req.params.idOrSlug;
    const query = mongoose.isValidObjectId(key)
      ? { $or: [{ _id: key }, { slug: key }, { sku: key.toUpperCase() }] }
      : { $or: [{ slug: key }, { sku: key.toUpperCase() }] };

    const product = await Product.findOneAndDelete(query);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    return res.json({ success: true, message: 'Product removed from catalog' });
  } catch (err) {
    return next(err);
  }
});

export default router;
