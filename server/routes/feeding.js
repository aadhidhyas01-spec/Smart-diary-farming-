const createCrudRouter = require('./crudFactory');
const FeedingRecord = require('../models/FeedingRecord');

module.exports = createCrudRouter(FeedingRecord, { sort: { date: -1, createdAt: -1 } });
