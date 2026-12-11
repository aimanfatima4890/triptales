const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');
const { getCategories, createCategory, updateCategory, deleteCategory } = require('../controllers/categoryController');

const rules = [body('name').trim().isLength({ min: 2 }).withMessage('Category name must be at least 2 characters')];

router.get('/', getCategories);
router.post('/', protect, adminOnly, rules, validate, createCategory);
router.put('/:id', protect, adminOnly, rules, validate, updateCategory);
router.delete('/:id', protect, adminOnly, deleteCategory);

module.exports = router;
