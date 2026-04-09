const mongoose = require('mongoose');
require('dotenv').config();

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const GNEWS_API_KEY = process.env.GNEWS_API_KEY;
const MEDIASTACK_API_KEY = process.env.MEDIASTACK_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  const News = require('./models/News');

  const categories = ['entertainment', 'technology', 'business', 'politics', 'sports', 'lifestyle'];

  const sampleNews = [
    {
      title: 'New Sci-Fi Epic Breaks Box Office Records Worldwide',
      slug: 'new-sci-fi-epic-breaks-box-office-records-worldwide',
      content: 'The highly anticipated science fiction film has shattered global box office records in its opening weekend, earning over $400 million worldwide. Critics and audiences alike have praised the groundbreaking visual effects and compelling narrative that pushes the boundaries of the genre. The film\'s success marks a significant milestone for the studio, which invested heavily in cutting-edge technology and a stellar ensemble cast. Industry analysts predict the film will continue to dominate the box office in the coming weeks, potentially becoming one of the highest-grossing films of all time.',
      summary: 'A groundbreaking science fiction film earns over $400 million globally in its opening weekend, setting new industry records.',
      category: 'entertainment',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: true,
      tags: ['entertainment', 'movies', 'box-office'],
    },
    {
      title: 'AI Breakthrough: New Model Achieves Human-Level Reasoning',
      slug: 'ai-breakthrough-new-model-achieves-human-level-reasoning',
      content: 'Researchers have announced a major breakthrough in artificial intelligence, unveiling a new model that demonstrates human-level reasoning capabilities across a wide range of complex tasks. The model, trained on an unprecedented dataset, shows remarkable ability to understand context, draw inferences, and solve novel problems without specific training. Experts suggest this could accelerate AI applications in healthcare, scientific research, and education. However, the development has also reignited discussions about AI safety and the need for robust governance frameworks to ensure responsible deployment.',
      summary: 'A new AI model demonstrates human-level reasoning, sparking both excitement and calls for responsible governance.',
      category: 'technology',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: true,
      tags: ['technology', 'ai', 'research'],
    },
    {
      title: 'Global Markets Rally as Central Banks Signal Policy Shift',
      slug: 'global-markets-rally-as-central-banks-signal-policy-shift',
      content: 'Stock markets around the world surged following coordinated statements from major central banks indicating a potential shift toward more accommodative monetary policies. The S&P 500 climbed 2.3%, while European and Asian indices posted similar gains. Analysts attribute the rally to growing confidence that interest rate hikes may be coming to an end, potentially paving the way for a sustained economic recovery. Bond yields fell sharply as investors repositioned their portfolios in anticipation of a more favorable interest rate environment.',
      summary: 'Global stock markets surge as central banks signal potential shift toward accommodative monetary policies.',
      category: 'business',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: true,
      tags: ['business', 'markets', 'economy'],
    },
    {
      title: 'Landmark Climate Legislation Passes After Intense Debate',
      slug: 'landmark-climate-legislation-passes-after-intense-debate',
      content: 'After months of intense negotiations and debate, lawmakers have passed comprehensive climate legislation that sets ambitious targets for carbon emission reductions. The bill includes significant investments in renewable energy infrastructure, tax incentives for clean technology adoption, and stricter regulations on industrial emissions. Supporters hail it as a turning point in environmental policy, while critics argue it may impose undue burdens on certain industries. The legislation is expected to be signed into law within the coming week.',
      summary: 'Comprehensive climate legislation passes with ambitious emission reduction targets and clean energy investments.',
      category: 'politics',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: true,
      tags: ['politics', 'climate', 'legislation'],
    },
    {
      title: 'Underdog Team Stuns Champions in Dramatic Overtime Victory',
      slug: 'underdog-team-stuns-champions-in-dramatic-overtime-victory',
      content: 'In one of the most thrilling matches of the season, the underdog squad pulled off an incredible upset against the defending champions with a last-second overtime goal. The packed stadium erupted as the final whistle confirmed what many thought impossible. The victory marks the team\'s first win against the champions in over a decade and has completely reshaped the playoff picture. The winning goal came from an unlikely hero — a rookie who was only playing due to an injury to the starting forward.',
      summary: 'An underdog team defeats the defending champions in a dramatic overtime finish, reshaping the playoff race.',
      category: 'sports',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: true,
      tags: ['sports', 'upset', 'overtime'],
    },
    {
      title: 'Minimalist Living Trend Continues to Reshape Urban Housing',
      slug: 'minimalist-living-trend-continues-to-reshape-urban-housing',
      content: 'The minimalist living movement continues to gain momentum in urban centers worldwide, fundamentally changing how people think about home and space. From micro-apartments with innovative storage solutions to co-living spaces that prioritize community over square footage, developers are adapting to meet the growing demand for simpler, more intentional living arrangements. The trend, driven largely by millennials and Gen Z, reflects broader shifts in values around sustainability, experiences over possessions, and financial flexibility.',
      summary: 'The minimalist living trend transforms urban housing with micro-apartments and co-living spaces gaining popularity.',
      category: 'lifestyle',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: true,
      tags: ['lifestyle', 'minimalism', 'urban-living'],
    },
    // Additional articles for each category
    {
      title: 'Streaming Giant Announces Ambitious Original Content Slate',
      slug: 'streaming-giant-announces-ambitious-original-content-slate',
      content: 'The leading streaming platform has unveiled its most ambitious content lineup yet, with over 50 original productions scheduled for release in the coming year. The slate includes high-profile collaborations with A-list directors and actors, as well as innovative interactive content that pushes the boundaries of traditional storytelling. Industry observers note that this aggressive investment comes at a time when competition in the streaming space is fiercer than ever, with multiple platforms vying for subscriber attention.',
      summary: 'A major streaming platform announces over 50 original productions in its most ambitious content lineup to date.',
      category: 'entertainment',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: false,
      tags: ['entertainment', 'streaming', 'content'],
    },
    {
      title: 'Quantum Computing Milestone: 1000-Qubit Processor Achieved',
      slug: 'quantum-computing-milestone-1000-qubit-processor-achieved',
      content: 'A major technology company has achieved a significant milestone in quantum computing by successfully developing a 1000-qubit processor. This breakthrough represents a substantial leap forward from previous quantum systems and brings practical quantum computing applications closer to reality. The processor demonstrated stable operation at near-absolute-zero temperatures and successfully executed complex algorithms that would take classical computers years to solve. Researchers believe this development could revolutionize fields ranging from drug discovery to cryptography.',
      summary: 'A 1000-qubit quantum processor is developed, marking a major step toward practical quantum computing applications.',
      category: 'technology',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: false,
      tags: ['technology', 'quantum-computing', 'innovation'],
    },
    {
      title: 'Startup Economy Sees Record Venture Capital Investment',
      slug: 'startup-economy-sees-record-venture-capital-investment',
      content: 'Venture capital investment in startups has reached an all-time high, with over $300 billion deployed globally in the past quarter alone. The surge is driven by strong interest in AI-powered companies, clean technology ventures, and health-tech startups. Emerging markets are also seeing increased attention, with significant flows into Southeast Asian and African tech ecosystems. While the record investment signals confidence in innovation, some analysts warn of potential overvaluation in certain sectors.',
      summary: 'Global venture capital investment hits record levels, with $300 billion deployed in a single quarter.',
      category: 'business',
      image: '',
      source: 'Sample Data',
      sourceUrl: '',
      isPublished: true,
      isFeatured: false,
      tags: ['business', 'startups', 'venture-capital'],
    },
  ];

  // Only seed if collection is empty
  const count = await News.countDocuments();
  if (count === 0) {
    await News.insertMany(sampleNews);
    console.log(`Seeded ${sampleNews.length} sample articles`);
  } else {
    console.log(`Database already has ${count} articles, skipping seed`);
  }

  await mongoose.disconnect();
}

seed().catch(console.error);
