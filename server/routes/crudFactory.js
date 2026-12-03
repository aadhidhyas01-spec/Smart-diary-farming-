const express = require('express');
const auth = require('../middleware/auth');

function createCrudRouter(Model, { sort = { createdAt: -1 }, beforeSave } = {}) {
  const router = express.Router();
  router.use(auth);

  router.get('/', async (req, res) => {
    try {
      const items = await Model.find().sort(sort);
      res.json(items);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const payload = beforeSave ? beforeSave(req.body) : req.body;
      const item = await Model.create(payload);
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  router.put('/:id', async (req, res) => {
    try {
      const payload = beforeSave ? beforeSave(req.body) : req.body;
      const item = await Model.findByIdAndUpdate(req.params.id, payload, {
        new: true,
        runValidators: true,
      });
      if (!item) return res.status(404).json({ message: 'Record not found' });
      res.json(item);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  router.delete('/:id', async (req, res) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: 'Record not found' });
      res.json({ message: 'Record deleted' });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  return router;
}

module.exports = createCrudRouter;
