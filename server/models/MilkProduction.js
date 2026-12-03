const mongoose = require('mongoose');

const milkProductionSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    cattleTag: { type: String, required: true, trim: true },
    morningLitres: { type: Number, required: true, min: 0 },
    eveningLitres: { type: Number, required: true, min: 0 },
    totalLitres: { type: Number, required: true, min: 0 },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MilkProduction', milkProductionSchema);
