const mongoose = require('mongoose');

const feedingRecordSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    cattleGroup: { type: String, required: true, trim: true },
    feedType: { type: String, required: true, trim: true },
    quantityKg: { type: Number, required: true, min: 0 },
    schedule: { type: String, enum: ['Morning', 'Afternoon', 'Evening', 'Full Day'], default: 'Morning' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FeedingRecord', feedingRecordSchema);
