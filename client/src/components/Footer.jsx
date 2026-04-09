import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <span className="logo-accent">S</span>pocera Nard
            </Link>
            <p className="footer-tagline">Your trusted source for news, reimagined with AI-powered journalism.</p>
            <div className="social-links">
              <a href="#" className="social-link" title="Facebook"><Globe size={18} /></a>
              <a href="#" className="social-link" title="Twitter"><Globe size={18} /></a>
              <a href="#" className="social-link" title="Instagram"><Globe size={18} /></a>
              <a href="#" className="social-link" title="YouTube"><Globe size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <Link to="/category/entertainment">Entertainment</Link>
            <Link to="/category/technology">Technology</Link>
            <Link to="/category/business">Business</Link>
            <Link to="/category/politics">Politics</Link>
            <Link to="/category/sports">Sports</Link>
            <Link to="/category/lifestyle">Lifestyle</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>

          <div className="footer-col">
            <h4>Newsletter</h4>
            <p className="footer-text">Get the latest news delivered to your inbox daily.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Spocera Nard. All rights reserved.</p>
          <button className="back-to-top" onClick={scrollToTop}>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
