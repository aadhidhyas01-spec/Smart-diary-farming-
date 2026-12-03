const express = require('express');
const auth = require('../middleware/auth');
const Cattle = require('../models/Cattle');
const MilkProduction = require('../models/MilkProduction');
const HealthRecord = require('../models/HealthRecord');
const FeedingRecord = require('../models/FeedingRecord');
const Customer = require('../models/Customer');
const Sale = require('../models/Sale');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const [
      totalCattle,
      healthyCattle,
      milkRecords,
      healthCount,
      feedingCount,
      customerCount,
      salesRecords,
    ] = await Promise.all([
      Cattle.countDocuments(),
      Cattle.countDocuments({ status: 'Healthy' }),
      MilkProduction.find().sort({ date: -1, createdAt: -1 }).limit(100),
      HealthRecord.countDocuments(),
      FeedingRecord.countDocuments(),
      Customer.countDocuments(),
      Sale.find().sort({ date: -1, createdAt: -1 }).limit(100),
    ]);

    const totalMilkLitres = milkRecords.reduce((sum, r) => sum + (Number(r.totalLitres) || 0), 0);
    const totalRevenue = salesRecords.reduce((sum, s) => sum + (Number(s.totalAmount) || 0), 0);
    const pendingPayments = salesRecords
      .filter((s) => s.paymentStatus === 'Pending')
      .reduce((sum, s) => sum + (Number(s.totalAmount) || 0), 0);

    res.json({
      stats: {
        totalCattle,
        healthyCattle,
        totalMilkLitres: Number(totalMilkLitres.toFixed(2)),
        healthCount,
        feedingCount,
        customerCount,
        totalRevenue: Number(totalRevenue.toFixed(2)),
        pendingPayments: Number(pendingPayments.toFixed(2)),
      },
      recentMilk: milkRecords.slice(0, 5),
      recentSales: salesRecords.slice(0, 5),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
