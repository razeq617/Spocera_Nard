import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bell, Search } from 'lucide-react';
import SubscribeModal from './SubscribeModal';
import './Navbar.css';

const categories = [
  { name: 'Entertainment', path: '/category/entertainment' },
  { name: 'Technology', path: '/category/technology' },
  { name: 'Business', path: '/category/business' },
  { name: 'Politics', path: '/category/politics' },
  { name: 'Sports', path: '/category/sports' },
  { name: 'Lifestyle', path: '/category/lifestyle' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSubscribe, setShowSubscribe] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-left">
            <Link to="/" className="logo">
              <span className="logo-accent">S</span>pocera Nard
            </Link>
          </div>

          <div className={`navbar-center ${isOpen ? 'active' : ''}`}>
            <Link
              to="/"
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.path}
                to={cat.path}
                className={`nav-link ${location.pathname === cat.path ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="navbar-right">
            <button className="icon-btn" onClick={() => setShowSearch(!showSearch)}>
              <Search size={18} />
            </button>
            <button className="subscribe-btn" onClick={() => setShowSubscribe(true)}>
              Subscribe
            </button>
            <button className="icon-btn mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {showSearch && (
          <div className="search-bar">
            <div className="container">
              <form onSubmit={handleSearch} className="search-form">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </form>
            </div>
          </div>
        )}
      </nav>

      {showSubscribe && <SubscribeModal onClose={() => setShowSubscribe(false)} />}
    </>
  );
}
