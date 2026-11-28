import { Router } from 'express';
import { body, param } from 'express-validator';
import { Task } from '../models/Task.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.use(protect);

// GET /api/tasks - List tasks for authenticated user (admin sees all if ?all=true)
router.get('/', async (req, res, next) => {
  try {
    const filter =
      req.user.role === 'admin' && req.query.all === 'true'
        ? {}
        : { user: req.user._id };

    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, tasks });
  } catch (err) {
    next(err);
  }
});

// GET /api/tasks/:id - Get single task
router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task ID')],
  validateRequest,
  async (req, res, next) => {
    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      if (
        task.user.toString() !== req.user._id.toString() &&
        req.user.role !== 'admin'
      ) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }
      return res.json({ success: true, task });
    } catch (err) {
      return next(err);
    }
  }
);

// POST /api/tasks - Create task
router.post(
  '/',
  [
    body('title')
      .trim()
      .isLength({ min: 2, max: 160 })
      .withMessage('Title must be between 2 and 160 characters.'),
    body('description')
      .optional()
      .isString()
      .isLength({ max: 1000 })
      .withMessage('Description cannot exceed 1000 characters.'),
    body('status')
      .optional()
      .isIn(['pending', 'in_progress', 'completed'])
      .withMessage('Status must be pending, in_progress, or completed.'),
    body('priority')
      .optional()
      .isIn(['low', 'medium', 'high'])
      .withMessage('Priority must be low, medium, or high.'),
    body('category').optional().isString().trim(),
    body('dueDate').optional({ values: 'null' }).isISO8601().toDate(),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { title, description, status, priority, category, dueDate } = req.body;
      const task = await Task.create({
        title,
        description: description || '',
        status: status || 'pending',
        priority: priority || 'medium',
        category: category || 'Operations',
        dueDate: dueDate || null,
        user: req.user._id,
      });
      res.status(201).json({ success: true, task });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/tasks/:id - Update task
router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid task ID'),
    body('title')
      .optional()
      .trim()
      .isLength({ min: 2, max: 160 })
      .withMessage('Title must be between 2 and 160 characters.'),
    body('description').optional().isString().isLength({ max: 1000 }),
    body('status')
      .optional()
      .isIn(['pending', 'in_progress', 'completed'])
      .withMessage('Invalid status value.'),
    body('priority')
      .optional()
      .isIn(['low', 'medium', 'high'])
      .withMessage('Invalid priority value.'),
    body('category').optional().isString().trim(),
    body('dueDate').optional({ values: 'null' }).isISO8601().toDate(),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      if (
        task.user.toString() !== req.user._id.toString() &&
        req.user.role !== 'admin'
      ) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }

      const updatable = ['title', 'description', 'status', 'priority', 'category', 'dueDate'];
      for (const field of updatable) {
        if (req.body[field] !== undefined) {
          task[field] = req.body[field];
        }
      }
      await task.save();
      return res.json({ success: true, task });
    } catch (err) {
      return next(err);
    }
  }
);

// DELETE /api/tasks/:id - Delete task
router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task ID')],
  validateRequest,
  async (req, res, next) => {
    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      if (
        task.user.toString() !== req.user._id.toString() &&
        req.user.role !== 'admin'
      ) {
        return res.status(403).json({ success: false, message: 'Access denied' });
      }
      await task.deleteOne();
      return res.json({ success: true, message: 'Task deleted' });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
