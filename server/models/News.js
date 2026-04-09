const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  summary: { type: String, required: true },
  category: {
    type: String,
    enum: ['entertainment', 'technology', 'business', 'politics', 'sports', 'lifestyle'],
    required: true,
  },
  image: { type: String, default: '' },
  source: { type: String, default: '' },
  sourceUrl: { type: String, default: '' },
  author: { type: String, default: 'Spocera Nard News' },
  isPublished: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  tags: [{ type: String }],
  originalTitle: { type: String, default: '' },
  originalContent: { type: String, default: '' },
  rewrittenBy: { type: String, default: 'AI' },
}, { timestamps: true });

newsSchema.index({ category: 1, createdAt: -1 });
newsSchema.index({ isFeatured: 1, createdAt: -1 });
newsSchema.index({ slug: 1 });

module.exports = mongoose.model('News', newsSchema);
