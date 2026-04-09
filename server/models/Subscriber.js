const mongoose = require('mongoose');

const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  isActive: { type: Boolean, default: true },
  categories: [{
    type: String,
    enum: ['entertainment', 'technology', 'business', 'politics', 'sports', 'lifestyle'],
  }],
}, { timestamps: true });

module.exports = mongoose.model('Subscriber', subscriberSchema);
