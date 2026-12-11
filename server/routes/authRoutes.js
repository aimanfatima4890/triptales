const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { register, login, getMe } = require('../controllers/authController');

router.post(
  '/register',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email').isEmail().withMessage('Please enter a valid email').normalizeEmail(),
        body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
      .matches(/[^A-Za-z0-9\s]/).withMessage('Password must include at least one symbol'),
  ],
  validate,
  register
);
router.post(
  '/login',
  [body('email').isEmail().withMessage('Please enter a valid email').normalizeEmail(), body('password').notEmpty().withMessage('Password is required')],
  validate,
  login
);
router.get('/me', protect, getMe);

module.exports = router;
