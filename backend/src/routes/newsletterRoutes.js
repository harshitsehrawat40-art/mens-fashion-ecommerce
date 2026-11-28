import { Router } from 'express';
import { body } from 'express-validator';
import { Newsletter } from '../models/Newsletter.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.post(
  '/',
  [
    body('email')
      .trim()
      .isEmail()
      .normalizeEmail()
      .withMessage('Please enter a valid email address.'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const email = req.body.email.toLowerCase();
      await Newsletter.findOneAndUpdate(
        { email },
        { email },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      res.status(201).json({
        success: true,
        message: 'Subscribed to AUREUS Private Archive.',
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
