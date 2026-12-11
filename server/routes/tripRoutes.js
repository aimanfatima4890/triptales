const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { getTrips, getTrip, createTrip, updateTrip, deleteTrip, addActivity, removeActivity } = require('../controllers/tripController');

router.use(protect); // every trip route needs login

const tripRules = [
  body('name').trim().isLength({ min: 3 }).withMessage('Trip name must be at least 3 characters'),
  body('destination').notEmpty().withMessage('Destination is required'),
  body('startDate').isISO8601().withMessage('Start date is required'),
  body('endDate').isISO8601().withMessage('End date is required'),
  body('travellers').isInt({ min: 1, max: 50 }).withMessage('Travellers must be between 1 and 50'),
];
const activityRules = [
  body('day').isInt({ min: 1 }).withMessage('Day must be 1 or more'),
  body('title').trim().isLength({ min: 2 }).withMessage('Activity title must be at least 2 characters'),
];

router.get('/', getTrips);
router.post('/', tripRules, validate, createTrip);
router.get('/:id', getTrip);
router.put('/:id', updateTrip);
router.delete('/:id', deleteTrip);
router.post('/:id/itinerary', activityRules, validate, addActivity);
router.delete('/:id/itinerary/:dayId/:activityId', removeActivity);

module.exports = router;
