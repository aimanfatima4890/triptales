const Trip = require('../models/Trip');

const populateTrip = (q) => q.populate('destination', 'name region images estimatedCost');
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// load a trip and make sure it belongs to the logged-in user
const findOwnTrip = async (req, res) => {
  const trip = await Trip.findById(req.params.id);
  if (!trip) {
    res.status(404);
    throw new Error('Trip not found');
  }
  if (trip.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only access your own trips');
  }
  return trip;
};

// GET /api/trips?search=
const getTrips = async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.search) filter.name = { $regex: escapeRegex(req.query.search), $options: 'i' };
    res.json(await populateTrip(Trip.find(filter).sort('-createdAt')));
  } catch (err) {
    next(err);
  }
};

// GET /api/trips/:id
const getTrip = async (req, res, next) => {
  try {
    const trip = await findOwnTrip(req, res);
    res.json(await populateTrip(Trip.findById(trip._id)));
  } catch (err) {
    next(err);
  }
};

// POST /api/trips
const createTrip = async (req, res, next) => {
  try {
    const { name, destination, startDate, endDate, travellers, budget } = req.body;
    const trip = await Trip.create({ name, destination, startDate, endDate, travellers, budget, user: req.user._id });
    res.status(201).json(await populateTrip(Trip.findById(trip._id)));
  } catch (err) {
    next(err);
  }
};

// PUT /api/trips/:id   (details and/or budget)
const updateTrip = async (req, res, next) => {
  try {
    const trip = await findOwnTrip(req, res);
    ['name', 'destination', 'startDate', 'endDate', 'travellers', 'budget'].forEach((f) => {
      if (req.body[f] !== undefined) trip[f] = req.body[f];
    });
    await trip.save();
    res.json(await populateTrip(Trip.findById(trip._id)));
  } catch (err) {
    next(err);
  }
};

// DELETE /api/trips/:id
const deleteTrip = async (req, res, next) => {
  try {
    const trip = await findOwnTrip(req, res);
    await trip.deleteOne();
    res.json({ message: 'Trip deleted' });
  } catch (err) {
    next(err);
  }
};

// POST /api/trips/:id/itinerary   body: { day, title, time, notes }
const addActivity = async (req, res, next) => {
  try {
    const trip = await findOwnTrip(req, res);
    const { day, title, time, notes } = req.body;
    let entry = trip.itinerary.find((d) => d.day === Number(day));
    if (!entry) {
      trip.itinerary.push({ day: Number(day), activities: [] });
      entry = trip.itinerary[trip.itinerary.length - 1];
    }
    entry.activities.push({ title, time, notes });
    trip.itinerary.sort((a, b) => a.day - b.day);
    await trip.save();
    res.status(201).json(await populateTrip(Trip.findById(trip._id)));
  } catch (err) {
    next(err);
  }
};

// DELETE /api/trips/:id/itinerary/:dayId/:activityId
const removeActivity = async (req, res, next) => {
  try {
    const trip = await findOwnTrip(req, res);
    const day = trip.itinerary.id(req.params.dayId);
    if (!day) {
      res.status(404);
      throw new Error('Day not found');
    }
    const activity = day.activities.id(req.params.activityId);
    if (!activity) {
      res.status(404);
      throw new Error('Activity not found');
    }
    activity.deleteOne();
    if (day.activities.length === 0) day.deleteOne();
    await trip.save();
    res.json(await populateTrip(Trip.findById(trip._id)));
  } catch (err) {
    next(err);
  }
};

module.exports = { getTrips, getTrip, createTrip, updateTrip, deleteTrip, addActivity, removeActivity };
