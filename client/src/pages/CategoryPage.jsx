import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../utils/api';
import NewsCard from '../components/NewsCard';
import Loading from '../components/Loading';
import { ChevronRight } from 'lucide-react';
import './CategoryPage.css';

const categoryInfo = {
  entertainment: { title: 'Entertainment / Celebrity', desc: 'Popular culture, celebrities, film, and music' },
  technology: { title: 'Technology / Science', desc: 'Innovations, digital advancements, and research' },
  business: { title: 'Business / Finance', desc: 'Economy, corporate developments, and markets' },
  politics: { title: 'Politics', desc: 'Government, policy, and campaigns' },
  sports: { title: 'Sports', desc: 'Athletes, games, and teams' },
  lifestyle: { title: 'Lifestyle', desc: 'Human interest, culture, and trending topics' },
};

export default function CategoryPage() {
  const { category } = useParams();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 12;

  const info = categoryInfo[category] || { title: category, desc: '' };

  useEffect(() => {
    setPage(1);
  }, [category]);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      try {
        const { data } = await API.get(`/news?category=${category}&page=${page}&limit=${limit}`);
        setNews(data.news);
        setTotal(data.total);
      } catch (err) {
        console.error('Failed to fetch category news:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, [category, page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="category-page">
      <div className="category-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>{info.title}</span>
          </div>
          <h1>{info.title}</h1>
          <p>{info.desc}</p>
        </div>
      </div>

      <div className="container">
        {loading ? (
          <Loading />
        ) : news.length > 0 ? (
          <>
            <div className="category-grid">
              <NewsCard article={news[0]} variant="hero" />
              <div className="category-side">
                {news.slice(1, 4).map(a => (
                  <NewsCard key={a._id} article={a} variant="horizontal" />
                ))}
              </div>
            </div>
            {news.length > 4 && (
              <div className="news-grid category-all">
                {news.slice(4).map(a => (
                  <NewsCard key={a._id} article={a} />
                ))}
              </div>
            )}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={page <= 1}
                  onClick={() => setPage(p => p - 1)}
                >
                  Previous
                </button>
                <span className="page-info">Page {page} of {totalPages}</span>
                <button
                  className="page-btn"
                  disabled={page >= totalPages}
                  onClick={() => setPage(p => p + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <p>No articles found in this category yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
