const mongoose = require('mongoose');

const rewritingRuleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['entertainment', 'technology', 'business', 'politics', 'sports', 'lifestyle', 'global'],
    default: 'global',
  },
  tone: { type: String, default: 'professional' },
  instructions: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  priority: { type: Number, default: 0 },
  maxLength: { type: Number, default: 0 },
  addDisclaimer: { type: Boolean, default: false },
  disclaimerText: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('RewritingRule', rewritingRuleSchema);
