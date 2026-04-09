import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../utils/api';
import NewsCard from '../components/NewsCard';
import Loading from '../components/Loading';
import { ChevronRight, Clock, Eye, ExternalLink, Share2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import './ArticlePage.css';

const categoryLabels = {
  entertainment: 'Entertainment',
  technology: 'Technology',
  business: 'Business',
  politics: 'Politics',
  sports: 'Sports',
  lifestyle: 'Lifestyle',
};

const categoryColors = {
  entertainment: '#e63946',
  technology: '#3b82f6',
  business: '#f59e0b',
  politics: '#8b5cf6',
  sports: '#10b981',
  lifestyle: '#ec4899',
};

export default function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticle() {
      setLoading(true);
      try {
        const { data } = await API.get(`/news/${slug}`);
        setArticle(data.article);
        setRelated(data.related || []);
      } catch (err) {
        console.error('Failed to fetch article:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchArticle();
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.share({
        title: article.title,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (loading) return <Loading />;
  if (!article) return <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}><h2>Article not found</h2></div>;

  const color = categoryColors[article.category] || '#e63946';

  return (
    <article className="article-page">
      <div className="article-hero">
        {article.image && (
          <div className="article-hero-image">
            <img src={article.image} alt={article.title} />
            <div className="article-hero-overlay" />
          </div>
        )}
      </div>

      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/category/${article.category}`}>{categoryLabels[article.category]}</Link>
          <ChevronRight size={14} />
          <span>Article</span>
        </div>

        <div className="article-layout">
          <div className="article-main">
            <span className="article-category-badge" style={{ color, background: `${color}18` }}>
              {categoryLabels[article.category]}
            </span>
            <h1 className="article-title">{article.title}</h1>

            <div className="article-meta">
              <span><Clock size={14} /> {formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}</span>
              <span><Eye size={14} /> {article.views} views</span>
              {article.source && <span>By {article.source}</span>}
              <button className="share-btn" onClick={handleShare}>
                <Share2 size={14} /> Share
              </button>
            </div>

            {article.image && !article.heroShown && (
              <div className="article-featured-image">
                <img src={article.image} alt={article.title} />
              </div>
            )}

            <div className="article-content">
              {article.content.split('\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {article.sourceUrl && (
              <div className="article-source">
                <ExternalLink size={14} />
                <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">View original source</a>
              </div>
            )}
          </div>

          <aside className="article-sidebar">
            <h3>Related Stories</h3>
            {related.length > 0 ? (
              related.map(a => (
                <NewsCard key={a._id} article={a} variant="horizontal" />
              ))
            ) : (
              <p className="sidebar-empty">No related articles found.</p>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
