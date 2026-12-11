const User = require('../models/User');
const Trip = require('../models/Trip');
const Destination = require('../models/Destination');
const Category = require('../models/Category');
const Favorite = require('../models/Favorite');

// GET /api/admin/stats
const getStats = async (req, res, next) => {
  try {
    const [users, trips, destinations, categories, favorites] = await Promise.all([
      User.countDocuments(),
      Trip.countDocuments(),
      Destination.countDocuments(),
      Category.countDocuments(),
      Favorite.countDocuments(),
    ]);
    res.json({ users, trips, destinations, categories, favorites });
  } catch (err) {
    next(err);
  }
};

module.exports = { getStats };
