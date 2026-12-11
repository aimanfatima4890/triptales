const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Category name is required'], unique: true, trim: true, minlength: [2, 'Name must be at least 2 characters'] },
    description: { type: String, trim: true, maxlength: [300, 'Description is too long'], default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
