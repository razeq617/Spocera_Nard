const express = require('express');
const router = express.Router();
const News = require('../models/News');
const jwt = require('jsonwebtoken');
const { auth } = require('../middleware/auth');

// GET /api/news — public, with pagination & category filter
router.get('/', async (req, res) => {
  try {
    const { category, page = 1, limit = 12, search, featured, showAll } = req.query;
    const filter = {};
    // Only filter published for non-admin requests
    const token = req.header('Authorization')?.replace('Bearer ', '');
    let isAdmin = false;
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        isAdmin = decoded.role === 'admin';
      } catch {}
    }
    if (!isAdmin || showAll !== 'true') {
      filter.isPublished = true;
    }
    if (category) filter.category = category;
    if (featured === 'true') filter.isFeatured = true;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { summary: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    const total = await News.countDocuments(filter);
    const news = await News.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-originalContent -originalTitle');

    res.json({ news, total, pages: Math.ceil(total / limit), page: parseInt(page) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/news/stats — dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const [total, totalViews] = await Promise.all([
      News.countDocuments({ isPublished: true }),
      News.aggregate([{ $group: { _id: null, totalViews: { $sum: '$views' } } }]),
    ]);
    res.json({ totalArticles: total, totalViews: totalViews[0]?.totalViews || 0 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/news/featured
router.get('/featured', async (req, res) => {
  try {
    const featured = await News.find({ isPublished: true, isFeatured: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('-originalContent -originalTitle');
    res.json(featured);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/news/:slug
router.get('/:slug', async (req, res) => {
  try {
    const article = await News.findOne({ slug: req.params.slug, isPublished: true });
    if (!article) return res.status(404).json({ message: 'Article not found' });

    article.views += 1;
    await article.save();

    // Get related articles
    const related = await News.find({
      category: article.category,
      _id: { $ne: article._id },
      isPublished: true,
    })
      .sort({ createdAt: -1 })
      .limit(4)
      .select('-originalContent -originalTitle');

    res.json({ article, related });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/news — admin only
router.post('/', auth, async (req, res) => {
  try {
    const article = new News(req.body);
    article.slug = generateSlug(req.body.title);
    await article.save();
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/news/:id — admin only
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.body.title) req.body.slug = generateSlug(req.body.title);
    const article = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!article) return res.status(404).json({ message: 'Article not found' });
    res.json(article);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/news/:id — admin only
router.delete('/:id', auth, async (req, res) => {
  try {
    const article = await News.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ message: 'Article not found' });
    res.json({ message: 'Article deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    + '-' + Date.now().toString(36);
}

module.exports = router;
