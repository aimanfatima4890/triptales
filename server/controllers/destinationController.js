const Destination = require('../models/Destination');
const Favorite = require('../models/Favorite');
const Trip = require('../models/Trip');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/destinations?search=&region=&category=
const getDestinations = async (req, res, next) => {
  try {
    const { search, region, category } = req.query;
    const filter = {};
    if (search && search.trim()) filter.name = { $regex: escapeRegex(search.trim()), $options: 'i' };
    if (region) filter.region = region;
    if (category) filter.category = category;
    const list = await Destination.find(filter).populate('category', 'name').sort('name');
    res.json(list);
  } catch (err) {
    next(err);
  }
};

// GET /api/destinations/:id
const getDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id).populate('category', 'name description');
    if (!destination) {
      res.status(404);
      throw new Error('Destination not found');
    }
    res.json(destination);
  } catch (err) {
    next(err);
  }
};

const fields = ['name', 'region', 'description', 'images', 'attractions', 'activities', 'estimatedCost', 'category'];
const pick = (body) => fields.reduce((o, f) => (body[f] !== undefined ? { ...o, [f]: body[f] } : o), {});

// POST /api/destinations  (admin)
const createDestination = async (req, res, next) => {
  try {
    const destination = await Destination.create(pick(req.body));
    res.status(201).json(await destination.populate('category', 'name'));
  } catch (err) {
    next(err);
  }
};

// PUT /api/destinations/:id  (admin)
const updateDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      res.status(404);
      throw new Error('Destination not found');
    }
    destination.set(pick(req.body));
    await destination.save();
    res.json(await destination.populate('category', 'name'));
  } catch (err) {
    next(err);
  }
};

// DELETE /api/destinations/:id  (admin)
const deleteDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      res.status(404);
      throw new Error('Destination not found');
    }
    const trips = await Trip.countDocuments({ destination: destination._id });
    if (trips > 0) {
      res.status(400);
      throw new Error(`Cannot delete: ${trips} trip(s) use this destination`);
    }
    await Favorite.deleteMany({ destination: destination._id });
    await destination.deleteOne();
    res.json({ message: 'Destination deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDestinations, getDestination, createDestination, updateDestination, deleteDestination };
