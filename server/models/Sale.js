const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    customerName: { type: String, required: true, trim: true },
    quantityLitres: { type: Number, required: true, min: 0 },
    pricePerLitre: { type: Number, required: true, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    paymentStatus: { type: String, enum: ['Paid', 'Pending'], default: 'Paid' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Sale', saleSchema);
