const mongoose = require('mongoose');

const cost = { type: Number, min: [0, 'Amount cannot be negative'], default: 0 };

const activitySchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Activity title is required'], trim: true, minlength: [2, 'Title is too short'] },
  time: { type: String, default: '' },
  notes: { type: String, default: '', maxlength: 300 },
});

const daySchema = new mongoose.Schema({
  day: { type: Number, required: true, min: 1 },
  activities: [activitySchema],
});

const tripSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Trip name is required'], trim: true, minlength: [3, 'Trip name must be at least 3 characters'] },
    travellers: { type: Number, required: [true, 'Number of travellers is required'], min: [1, 'At least 1 traveller is required'], max: [50, 'Maximum 50 travellers'] },
    startDate: { type: Date, required: [true, 'Start date is required'] },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
      validate: {
        validator: function (v) {
          return !this.startDate || v >= this.startDate;
        },
        message: 'End date must be on or after the start date',
      },
    },
    itinerary: [daySchema],
    budget: { transport: cost, accommodation: cost, food: cost, activities: cost },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: [true, 'Destination is required'] },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

tripSchema.virtual('totalCost').get(function () {
  const b = this.budget || {};
  return (b.transport || 0) + (b.accommodation || 0) + (b.food || 0) + (b.activities || 0);
});

tripSchema.virtual('costPerTraveller').get(function () {
  return this.travellers ? Math.round(this.totalCost / this.travellers) : 0;
});

module.exports = mongoose.model('Trip', tripSchema);
