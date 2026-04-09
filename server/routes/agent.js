const express = require('express');
const router = express.Router();
const newsAgent = require('../services/newsAgent');
const { auth, adminOnly } = require('../middleware/auth');

// Trigger agent run
router.post('/run', auth, adminOnly, async (req, res) => {
  try {
    const results = await newsAgent.runAll();
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get agent status
router.get('/status', auth, async (req, res) => {
  res.json(newsAgent.getStatus());
});

module.exports = router;
