import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import './NewsCard.css';

const categoryColors = {
  entertainment: '#e63946',
  technology: '#3b82f6',
  business: '#f59e0b',
  politics: '#8b5cf6',
  sports: '#10b981',
  lifestyle: '#ec4899',
};

const categoryLabels = {
  entertainment: 'Entertainment',
  technology: 'Technology',
  business: 'Business',
  politics: 'Politics',
  sports: 'Sports',
  lifestyle: 'Lifestyle',
};

export default function NewsCard({ article, variant = 'default' }) {
  const color = categoryColors[article.category] || '#e63946';

  if (variant === 'hero') return <HeroCard article={article} color={color} />;
  if (variant === 'horizontal') return <HorizontalCard article={article} color={color} />;
  return <DefaultCard article={article} color={color} />;
}

function DefaultCard({ article, color }) {
  return (
    <Link to={`/article/${article.slug}`} className="news-card">
      <div className="card-image">
        {article.image ? (
          <img src={article.image} alt={article.title} loading="lazy" />
        ) : (
          <div className="card-placeholder" style={{ background: `linear-gradient(135deg, ${color}33, ${color}11)` }}>
            <span style={{ color }}>{categoryLabels[article.category]?.[0] || 'N'}</span>
          </div>
        )}
        <span className="card-badge" style={{ background: color }}>
          {categoryLabels[article.category]}
        </span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{article.title}</h3>
        <p className="card-summary">{article.summary}</p>
        <div className="card-meta">
          <span><Clock size={13} /> {formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}</span>
          {article.source && <span className="card-source">{article.source}</span>}
        </div>
      </div>
    </Link>
  );
}

function HeroCard({ article, color }) {
  return (
    <Link to={`/article/${article.slug}`} className="news-card hero-card">
      <div className="hero-image">
        {article.image ? (
          <img src={article.image} alt={article.title} loading="lazy" />
        ) : (
          <div className="card-placeholder hero-placeholder" style={{ background: `linear-gradient(135deg, ${color}44, ${color}11)` }}>
            <span style={{ color }}>{categoryLabels[article.category]?.[0] || 'N'}</span>
          </div>
        )}
        <div className="hero-overlay">
          <span className="card-badge" style={{ background: color }}>
            {categoryLabels[article.category]}
          </span>
          <h2 className="hero-title">{article.title}</h2>
          <p className="hero-summary">{article.summary}</p>
          <div className="card-meta">
            <span><Clock size={13} /> {formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}</span>
            {article.source && <span className="card-source">{article.source}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}

function HorizontalCard({ article, color }) {
  return (
    <Link to={`/article/${article.slug}`} className="news-card horizontal-card">
      <div className="horizontal-image">
        {article.image ? (
          <img src={article.image} alt={article.title} loading="lazy" />
        ) : (
          <div className="card-placeholder small-placeholder" style={{ background: `linear-gradient(135deg, ${color}33, ${color}11)` }}>
            <span style={{ color }}>{categoryLabels[article.category]?.[0] || 'N'}</span>
          </div>
        )}
      </div>
      <div className="horizontal-body">
        <span className="horizontal-badge" style={{ color, background: `${color}18` }}>
          {categoryLabels[article.category]}
        </span>
        <h4 className="horizontal-title">{article.title}</h4>
        <div className="card-meta">
          <span><Clock size={12} /> {formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}</span>
        </div>
      </div>
    </Link>
  );
}
