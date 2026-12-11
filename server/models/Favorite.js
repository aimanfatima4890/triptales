const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
  },
  { timestamps: true }
);

// a user can favourite a destination only once
favoriteSchema.index({ user: 1, destination: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
