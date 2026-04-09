import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './StaticPage.css';

export default function AboutPage() {
  return (
    <div className="static-page">
      <div className="container">
        <div className="breadcrumb" style={{ marginBottom: 24 }}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>About Us</span>
        </div>

        <h1>About Spocera Nard</h1>
        <p className="page-subtitle">Your trusted source for news, reimagined with AI.</p>

        <p>
          Spocera Nard is an AI-powered news platform that aggregates headlines from trusted sources
          around the world and rewrites them with clarity, accuracy, and a consistent editorial voice.
          Our mission is to make staying informed easier and more engaging for everyone.
        </p>

        <h2>How It Works</h2>
        <p>
          Our news agent continuously fetches articles from reputable APIs including NewsAPI, GNews,
          and Mediastack. Each article is then processed by our AI rewriting engine, which follows
          category-specific editorial rules to ensure the right tone, style, and level of detail for
          every topic — from technology to sports to politics.
        </p>

        <h2>Our Commitment</h2>
        <ul>
          <li><strong>Accuracy</strong> — We preserve all factual information from original sources.</li>
          <li><strong>Neutrality</strong> — Political coverage is presented without partisan bias.</li>
          <li><strong>Clarity</strong> — Complex stories are made accessible without oversimplification.</li>
          <li><strong>Transparency</strong> — Original sources are always linked on every article.</li>
        </ul>

        <h2>Contact Us</h2>
        <p>
          Have questions, feedback, or partnership inquiries? We'd love to hear from you.
          Reach out at <a href="mailto:hello@spoceranard.com">hello@spoceranard.com</a>.
        </p>

        <p className="last-updated">Last updated: April 2026</p>
      </div>
    </div>
  );
}
