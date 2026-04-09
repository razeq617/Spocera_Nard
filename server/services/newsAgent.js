const axios = require('axios');
const News = require('../models/News');
const RewritingRule = require('../models/RewritingRule');

const CATEGORY_MAP = {
  entertainment: { newsapi: 'entertainment', gnews: 'entertainment', mediastack: 'entertainment' },
  technology: { newsapi: 'technology', gnews: 'technology', mediastack: 'technology' },
  business: { newsapi: 'business', gnews: 'business', mediastack: 'business' },
  politics: { newsapi: 'politics', gnews: 'politics', mediastack: 'politics' },
  sports: { newsapi: 'sports', gnews: 'sports', mediastack: 'sports' },
  lifestyle: { newsapi: 'general', gnews: 'world', mediastack: 'general' },
};

class NewsAgent {
  constructor() {
    this.isRunning = false;
    this.lastRun = null;
    this.results = { fetched: 0, rewritten: 0, saved: 0, errors: [] };
  }

  async runAll() {
    if (this.isRunning) return { message: 'Agent already running' };
    this.isRunning = true;
    this.results = { fetched: 0, rewritten: 0, saved: 0, errors: [] };

    try {
      const categories = Object.keys(CATEGORY_MAP);
      for (const category of categories) {
        try {
          const articles = await this.fetchFromAllSources(category);
          this.results.fetched += articles.length;

          for (const article of articles) {
            try {
              const exists = await News.findOne({ sourceUrl: article.url });
              if (exists) continue;

              const rewritten = await this.rewriteArticle(article, category);
              this.results.rewritten++;

              const saved = await this.saveArticle(rewritten, article, category);
              if (saved) this.results.saved++;
            } catch (err) {
              this.results.errors.push({ article: article.title, error: err.message });
            }
          }
        } catch (err) {
          this.results.errors.push({ category, error: err.message });
        }
      }
    } finally {
      this.isRunning = false;
      this.lastRun = new Date();
    }

    return this.results;
  }

  async fetchFromAllSources(category) {
    const sources = [
      () => this.fetchFromNewsAPI(category),
      () => this.fetchFromGNews(category),
      () => this.fetchFromMediastack(category),
    ];

    const results = [];
    for (const fetcher of sources) {
      try {
        const articles = await fetcher();
        results.push(...articles);
      } catch (err) {
        console.error(`Source error for ${category}:`, err.message);
      }
    }
    return results;
  }

  async fetchFromNewsAPI(category) {
    const apiKey = process.env.NEWS_API_KEY;
    if (!apiKey || apiKey === 'your_newsapi_key_here') return [];

    const cat = CATEGORY_MAP[category]?.newsapi || 'general';
    const { data } = await axios.get('https://newsapi.org/v2/top-headlines', {
      params: { category: cat, country: 'us', pageSize: 10, apiKey: apiKey },
      timeout: 10000,
    });

    return (data.articles || [])
      .filter(a => a.title && a.title !== '[Removed]')
      .map(a => ({
        title: a.title,
        description: a.description || '',
        content: a.content || a.description || '',
        url: a.url,
        image: a.urlToImage || '',
        source: a.source?.name || 'NewsAPI',
        publishedAt: a.publishedAt,
      }));
  }

  async fetchFromGNews(category) {
    const apiKey = process.env.GNEWS_API_KEY;
    if (!apiKey || apiKey === 'your_gnews_key_here') return [];

    const cat = CATEGORY_MAP[category]?.gnews || 'general';
    const { data } = await axios.get('https://gnews.io/api/v4/top-headlines', {
      params: { category: cat, lang: 'en', max: 10, apikey: apiKey },
      timeout: 10000,
    });

    return (data.articles || []).map(a => ({
      title: a.title,
      description: a.description || '',
      content: a.content || a.description || '',
      url: a.url,
      image: a.image || '',
      source: a.source?.name || 'GNews',
      publishedAt: a.publishedAt,
    }));
  }

  async fetchFromMediastack(category) {
    const apiKey = process.env.MEDIASTACK_API_KEY;
    if (!apiKey || apiKey === 'your_mediastack_key_here') return [];

    const cat = CATEGORY_MAP[category]?.mediastack || 'general';
    const { data } = await axios.get('http://api.mediastack.com/v1/news', {
      params: { categories: cat, countries: 'us', limit: 10, access_key: apiKey },
      timeout: 10000,
    });

    return (data.data || []).map(a => ({
      title: a.title,
      description: a.description || '',
      content: a.description || '',
      url: a.url,
      image: a.image || '',
      source: a.source || 'Mediastack',
      publishedAt: a.published_at,
    }));
  }

  async rewriteArticle(article, category) {
    const rules = await RewritingRule.find({ isActive: true, $or: [{ category }, { category: 'global' }] })
      .sort({ priority: -1 });

    const categoryRule = rules.find(r => r.category === category);
    const globalRule = rules.find(r => r.category === 'global');
    const activeRule = categoryRule || globalRule;

    const tone = activeRule?.tone || 'professional';
    const instructions = activeRule?.instructions || '';
    const maxLength = activeRule?.maxLength || 0;
    const addDisclaimer = activeRule?.addDisclaimer || false;
    const disclaimerText = activeRule?.disclaimerText || '';

    const apiKey = process.env.GLM_API_KEY;
    const apiBaseURL = process.env.GLM_API_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4';
    const model = process.env.GLM_MODEL || 'glm-5.1';
    if (!apiKey || apiKey === 'your_glm_api_key_here') {
      // Without GLM, do a simple rewrite with formatting
      return this.simpleRewrite(article, tone, addDisclaimer, disclaimerText);
    }

    const prompt = `You are a professional news writer for Spocera Nard News. Rewrite the following news article in a ${tone} tone.

${instructions ? `Additional instructions: ${instructions}` : ''}

Original Title: ${article.title}
Original Content: ${article.description} ${article.content}

Provide the output in this exact JSON format:
{
  "title": "rewritten title here",
  "summary": "2-3 sentence summary here",
  "content": "full rewritten article here${maxLength ? ` (max ${maxLength} characters)` : ''}"
}${addDisclaimer ? `\n\nAdd this disclaimer at the end: ${disclaimerText}` : ''}`;

    try {
      const { data } = await axios.post(
        `${apiBaseURL}/chat/completions`,
        {
          model,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 1500,
        },
        {
          headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
          timeout: 30000,
        }
      );

      const text = data.choices[0].message.content;
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          title: parsed.title || article.title,
          summary: parsed.summary || article.description,
          content: parsed.content || article.content,
        };
      }
    } catch (err) {
      console.error('GLM rewrite error:', err.message);
    }

    return this.simpleRewrite(article, tone, addDisclaimer, disclaimerText);
  }

  simpleRewrite(article, tone, addDisclaimer, disclaimerText) {
    const toneModifiers = {
      professional: { prefix: '', suffix: '' },
      casual: { prefix: '', suffix: '' },
      formal: { prefix: '', suffix: '' },
      engaging: { prefix: 'Breaking: ', suffix: '' },
    };
    const mod = toneModifiers[tone] || toneModifiers.professional;

    let content = article.content || article.description;
    if (!content || content.length < 50) {
      content = `${article.description || ''}. This story is developing and more details will be provided as they become available.`;
    }

    if (addDisclaimer && disclaimerText) {
      content += `\n\n${disclaimerText}`;
    }

    return {
      title: `${mod.prefix}${article.title}${mod.suffix}`,
      summary: article.description || article.title,
      content,
    };
  }

  async saveArticle(rewritten, original, category) {
    try {
      const slug = rewritten.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        + '-' + Date.now().toString(36);

      const article = new News({
        title: rewritten.title,
        slug,
        content: rewritten.content,
        summary: rewritten.summary,
        category,
        image: original.image || '',
        source: original.source,
        sourceUrl: original.url,
        originalTitle: original.title,
        originalContent: original.description,
        isPublished: true,
        isFeatured: false,
        rewrittenBy: 'AI Agent',
        tags: [category],
      });

      await article.save();
      return article;
    } catch (err) {
      if (err.code === 11000) return null; // duplicate slug
      throw err;
    }
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      lastRun: this.lastRun,
      lastResults: this.results,
    };
  }
}

module.exports = new NewsAgent();
