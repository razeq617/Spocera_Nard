import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import NewsCard from '../components/NewsCard';
import Loading from '../components/Loading';
import { TrendingUp, Zap } from 'lucide-react';
import './Home.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState({});
  const [loading, setLoading] = useState(true);

  const categoryList = ['entertainment', 'technology', 'business', 'politics', 'sports', 'lifestyle'];

  useEffect(() => {
    async function fetchData() {
      try {
        const [featuredRes, ...catRes] = await Promise.all([
          API.get('/news/featured'),
          ...categoryList.map(cat => API.get(`/news?category=${cat}&limit=4`))
        ]);

        setFeatured(featuredRes.data || []);
        const catData = {};
        categoryList.forEach((cat, i) => {
          catData[cat] = catRes[i].data.news || [];
        });
        setCategories(catData);
      } catch (err) {
        console.error('Failed to fetch home data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="home-page">
      {/* Hero / Featured Section */}
      <section className="hero-section">
        <div className="container">
          <div className="section-header">
            <Zap size={20} className="section-icon" />
            <h2>Featured Stories</h2>
          </div>
          {featured.length > 0 ? (
            <div className="hero-grid">
              <div className="hero-main">
                <NewsCard article={featured[0]} variant="hero" />
              </div>
              <div className="hero-side">
                {featured.slice(1, 5).map(article => (
                  <NewsCard key={article._id} article={article} variant="horizontal" />
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>No featured stories yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Category Sections */}
      {categoryList.map(cat => (
        categories[cat]?.length > 0 && (
          <section key={cat} className="category-section">
            <div className="container">
              <div className="section-header">
                <TrendingUp size={18} className="section-icon" />
                <h2>{cat.charAt(0).toUpperCase() + cat.slice(1)}</h2>
                <a href={`/category/${cat}`} className="see-all">See All →</a>
              </div>
              <div className="news-grid">
                {categories[cat].map(article => (
                  <NewsCard key={article._id} article={article} />
                ))}
              </div>
            </div>
          </section>
        )
      ))}
    </div>
  );
}
