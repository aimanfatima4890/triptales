const Favorite = require('../models/Favorite');
const Destination = require('../models/Destination');

const withDestination = { path: 'destination', populate: { path: 'category', select: 'name' } };

// GET /api/favorites
const getFavorites = async (req, res, next) => {
  try {
    const list = await Favorite.find({ user: req.user._id }).populate(withDestination).sort('-createdAt');
    res.json(list.filter((f) => f.destination)); // skip destinations deleted by admin
  } catch (err) {
    next(err);
  }
};

// POST /api/favorites/:destinationId
const addFavorite = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.destinationId);
    if (!destination) {
      res.status(404);
      throw new Error('Destination not found');
    }
    let fav = await Favorite.findOne({ user: req.user._id, destination: destination._id });
    let status = 200;
    if (!fav) {
      fav = await Favorite.create({ user: req.user._id, destination: destination._id });
      status = 201;
    }
    res.status(status).json(await fav.populate(withDestination));
  } catch (err) {
    next(err);
  }
};

// DELETE /api/favorites/:destinationId
const removeFavorite = async (req, res, next) => {
  try {
    const fav = await Favorite.findOneAndDelete({ user: req.user._id, destination: req.params.destinationId });
    if (!fav) {
      res.status(404);
      throw new Error('Favourite not found');
    }
    res.json({ message: 'Removed from favourites' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getFavorites, addFavorite, removeFavorite };
