const mongoose = require('mongoose');

const REGIONS = ['Gilgit-Baltistan', 'Khyber Pakhtunkhwa', 'Punjab', 'Sindh', 'Balochistan', 'Azad Kashmir', 'Islamabad'];

const cost = { type: Number, min: [0, 'Cost cannot be negative'], default: 0 };

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Destination name is required'], trim: true, minlength: [2, 'Name must be at least 2 characters'] },
    region: { type: String, required: [true, 'Region is required'], enum: { values: REGIONS, message: '{VALUE} is not a valid region' } },
    description: { type: String, required: [true, 'Description is required'], minlength: [20, 'Description must be at least 20 characters'] },
    images: { type: [String], default: [] },
    attractions: { type: [String], default: [] },
    activities: { type: [String], default: [] },
    estimatedCost: { transport: cost, accommodation: cost, food: cost, activities: cost },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: [true, 'Category is required'] },
  },
  { timestamps: true }
);

destinationSchema.statics.REGIONS = REGIONS;

module.exports = mongoose.model('Destination', destinationSchema);
