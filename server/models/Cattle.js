const mongoose = require('mongoose');

const cattleSchema = new mongoose.Schema(
  {
    tagId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    breed: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    gender: { type: String, enum: ['Female', 'Male'], default: 'Female' },
    status: { type: String, enum: ['Healthy', 'Under Treatment', 'Dry', 'Sold'], default: 'Healthy' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cattle', cattleSchema);
