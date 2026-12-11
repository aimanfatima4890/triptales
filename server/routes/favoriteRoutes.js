const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { getFavorites, addFavorite, removeFavorite } = require('../controllers/favoriteController');

router.use(protect);
router.get('/', getFavorites);
router.post('/:destinationId', addFavorite);
router.delete('/:destinationId', removeFavorite);

module.exports = router;
