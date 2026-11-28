import { Router } from 'express';
import { body } from 'express-validator';
import { User } from '../models/User.js';
import { protect, signToken } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.post(
  '/register',
  [
    body('fullName')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Full name must be between 2 and 100 characters.'),
    body('email')
      .trim()
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email address.'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long.'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { fullName, email, password } = req.body;
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: 'An account with this email already exists.',
        });
      }

      const passwordHash = await User.hashPassword(password);
      const user = await User.create({
        fullName,
        email: email.toLowerCase(),
        passwordHash,
        role: 'customer',
      });

      const token = signToken(user);
      return res.status(201).json({
        success: true,
        token,
        user,
      });
    } catch (err) {
      return next(err);
    }
  }
);

router.post(
  '/login',
  [
    body('email')
      .trim()
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email address.'),
    body('password')
      .notEmpty()
      .withMessage('Password is required.'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email: email.toLowerCase() }).select(
        '+passwordHash'
      );

      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const token = signToken(user);
      return res.json({
        success: true,
        token,
        user: user.toJSON(),
      });
    } catch (err) {
      return next(err);
    }
  }
);

router.get('/me', protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

export default router;
