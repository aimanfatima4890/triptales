const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Checks the JWT in the Authorization header: "Bearer <token>"
const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) {
      res.status(401);
      throw new Error('Not logged in. Please log in first.');
    }
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      res.status(401);
      throw new Error('User no longer exists.');
    }
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

// Role check: only admins pass
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  res.status(403);
  next(new Error('Access denied. Admins only.'));
};

module.exports = { protect, adminOnly };
