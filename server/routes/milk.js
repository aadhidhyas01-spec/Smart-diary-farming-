const createCrudRouter = require('./crudFactory');
const MilkProduction = require('../models/MilkProduction');

module.exports = createCrudRouter(MilkProduction, {
  sort: { date: -1, createdAt: -1 },
  beforeSave: (body) => {
    const morning = Number(body.morningLitres) || 0;
    const evening = Number(body.eveningLitres) || 0;
    return {
      ...body,
      morningLitres: morning,
      eveningLitres: evening,
      totalLitres: Number((morning + evening).toFixed(2)),
    };
  },
});
