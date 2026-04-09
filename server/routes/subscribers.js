const express = require('express');
const router = express.Router();
const Subscriber = require('../models/Subscriber');
const { auth } = require('../middleware/auth');

// Public subscribe
router.post('/', async (req, res) => {
  try {
    const { email, categories } = req.body;
    let subscriber = await Subscriber.findOne({ email });
    if (subscriber) {
      if (categories) subscriber.categories = categories;
      subscriber.isActive = true;
      await subscriber.save();
      return res.json(subscriber);
    }
    subscriber = new Subscriber({ email, categories });
    await subscriber.save();
    res.status(201).json(subscriber);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Email already subscribed' });
    res.status(400).json({ message: err.message });
  }
});

// Unsubscribe
router.post('/unsubscribe', async (req, res) => {
  try {
    const { email } = req.body;
    await Subscriber.findOneAndUpdate({ email }, { isActive: false });
    res.json({ message: 'Unsubscribed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: get all subscribers
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const total = await Subscriber.countDocuments();
    const subscribers = await Subscriber.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    res.json({ subscribers, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: delete subscriber
router.delete('/:id', auth, async (req, res) => {
  try {
    await Subscriber.findByIdAndDelete(req.params.id);
    res.json({ message: 'Subscriber deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
