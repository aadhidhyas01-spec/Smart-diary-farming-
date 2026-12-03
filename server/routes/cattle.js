const createCrudRouter = require('./crudFactory');
const Cattle = require('../models/Cattle');

module.exports = createCrudRouter(Cattle, { sort: { createdAt: -1 } });
