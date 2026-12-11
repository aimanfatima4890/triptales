const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');
const { getDestinations, getDestination, createDestination, updateDestination, deleteDestination } = require('../controllers/destinationController');

const rules = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('region').notEmpty().withMessage('Region is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('description').trim().isLength({ min: 20 }).withMessage('Description must be at least 20 characters'),
];

router.get('/', getDestinations);
router.get('/:id', getDestination);
router.post('/', protect, adminOnly, rules, validate, createDestination);
router.put('/:id', protect, adminOnly, rules, validate, updateDestination);
router.delete('/:id', protect, adminOnly, deleteDestination);

module.exports = router;
