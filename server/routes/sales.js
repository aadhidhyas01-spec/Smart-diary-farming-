const createCrudRouter = require('./crudFactory');
const Sale = require('../models/Sale');

module.exports = createCrudRouter(Sale, {
  sort: { date: -1, createdAt: -1 },
  beforeSave: (body) => {
    const qty = Number(body.quantityLitres) || 0;
    const price = Number(body.pricePerLitre) || 0;
    return {
      ...body,
      quantityLitres: qty,
      pricePerLitre: price,
      totalAmount: Number((qty * price).toFixed(2)),
    };
  },
});
