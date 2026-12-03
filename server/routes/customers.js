const createCrudRouter = require('./crudFactory');
const Customer = require('../models/Customer');

module.exports = createCrudRouter(Customer, { sort: { createdAt: -1 } });
