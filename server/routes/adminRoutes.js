const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const { getStats } = require('../controllers/adminController');

router.get('/stats', protect, adminOnly, getStats);

module.exports = router;
