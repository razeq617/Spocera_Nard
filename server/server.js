const express = require('express');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const connectDB = require('./config/db');
const newsRoutes = require('./routes/news');
const authRoutes = require('./routes/auth');
const subscriberRoutes = require('./routes/subscribers');
const rewritingRuleRoutes = require('./routes/rewritingRules');
const agentRoutes = require('./routes/agent');

const User = require('./models/User');

const app = express();

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again later.' },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // limit login attempts
  message: { message: 'Too many login attempts, please try again later.' },
});

// Middleware
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(limiter);

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/news', newsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/subscribers', subscriberRoutes);
app.use('/api/rewriting-rules', rewritingRuleRoutes);
app.use('/api/agent', agentRoutes);

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();

  // Create default admin if not exists
  const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!adminExists) {
    await User.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log('Default admin user created');
  }

  // Create default rewriting rules if not exists
  const RewritingRule = require('./models/RewritingRule');
  const rulesCount = await RewritingRule.countDocuments();
  if (rulesCount === 0) {
    await RewritingRule.insertMany([
      {
        name: 'Global Default Rule',
        category: 'global',
        tone: 'professional',
        instructions: 'Rewrite the article to be clear, accurate, and engaging. Maintain all factual information. Use proper journalistic style.',
        isActive: true,
        priority: 0,
      },
      {
        name: 'Technology News Rule',
        category: 'technology',
        tone: 'professional',
        instructions: 'Focus on technical accuracy and innovation impact. Explain complex concepts simply. Include relevant context about the technology.',
        isActive: true,
        priority: 10,
      },
      {
        name: 'Entertainment News Rule',
        category: 'entertainment',
        tone: 'engaging',
        instructions: 'Write in an entertaining, lively style. Focus on the human interest angle. Include relevant pop culture references.',
        isActive: true,
        priority: 10,
      },
      {
        name: 'Business News Rule',
        category: 'business',
        tone: 'formal',
        instructions: 'Maintain a formal, analytical tone. Focus on market impact and financial details. Use precise business terminology.',
        isActive: true,
        priority: 10,
      },
      {
        name: 'Politics News Rule',
        category: 'politics',
        tone: 'professional',
        instructions: 'Maintain strict neutrality and objectivity. Present multiple perspectives. Focus on policy implications rather than partisan angles.',
        isActive: true,
        priority: 10,
        addDisclaimer: true,
        disclaimerText: 'Spocera Nard News maintains political neutrality. Views expressed in original sources do not reflect our editorial stance.',
      },
      {
        name: 'Sports News Rule',
        category: 'sports',
        tone: 'engaging',
        instructions: 'Write with energy and excitement. Include key stats and game details. Focus on the competitive narrative.',
        isActive: true,
        priority: 10,
      },
      {
        name: 'Lifestyle News Rule',
        category: 'lifestyle',
        tone: 'casual',
        instructions: 'Write in a warm, relatable style. Focus on practical takeaways and human interest. Make content accessible and engaging.',
        isActive: true,
        priority: 10,
      },
    ]);
    console.log('Default rewriting rules created');
  }

  // Set up cron job to run agent every 2 hours
  const newsAgent = require('./services/newsAgent');
  const cron = require('node-cron');
  cron.schedule('0 */2 * * *', async () => {
    console.log('Running scheduled news fetch...');
    try {
      const results = await newsAgent.runAll();
      console.log('Scheduled fetch complete:', results);
    } catch (err) {
      console.error('Scheduled fetch error:', err.message);
    }
  });

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

start();
