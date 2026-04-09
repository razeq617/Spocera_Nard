import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import NewsCard from '../components/NewsCard';
import Loading from '../components/Loading';
import { Search } from 'lucide-react';
import './SearchPage.css';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!query) { setLoading(false); return; }
    async function search() {
      setLoading(true);
      try {
        const { data } = await API.get(`/news?search=${encodeURIComponent(query)}&limit=20`);
        setNews(data.news);
        setTotal(data.total);
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        setLoading(false);
      }
    }
    search();
  }, [query]);

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-header">
          <Search size={24} className="search-icon-lg" />
          <h1>Search Results for "{query}"</h1>
          {!loading && <p>{total} article{total !== 1 ? 's' : ''} found</p>}
        </div>

        {loading ? (
          <Loading />
        ) : news.length > 0 ? (
          <div className="search-grid">
            {news.map(a => (
              <NewsCard key={a._id} article={a} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No articles found matching your search. Try different keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
}
