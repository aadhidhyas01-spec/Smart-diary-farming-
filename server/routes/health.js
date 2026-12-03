const createCrudRouter = require('./crudFactory');
const HealthRecord = require('../models/HealthRecord');

module.exports = createCrudRouter(HealthRecord, { sort: { date: -1, createdAt: -1 } });
