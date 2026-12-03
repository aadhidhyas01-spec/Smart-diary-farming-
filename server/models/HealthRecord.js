const mongoose = require('mongoose');

const healthRecordSchema = new mongoose.Schema(
  {
    cattleTag: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    condition: { type: String, required: true, trim: true },
    treatment: { type: String, default: '' },
    vaccination: { type: String, default: '' },
    vetName: { type: String, default: '' },
    nextCheckup: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HealthRecord', healthRecordSchema);
