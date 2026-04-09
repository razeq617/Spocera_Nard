import React, { useState } from 'react';
import { X, Mail, Check } from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './SubscribeModal.css';

const categories = [
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'technology', label: 'Technology' },
  { id: 'business', label: 'Business' },
  { id: 'politics', label: 'Politics' },
  { id: 'sports', label: 'Sports' },
  { id: 'lifestyle', label: 'Lifestyle' },
];

export default function SubscribeModal({ onClose }) {
  const [email, setEmail] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const toggleCategory = (id) => {
    setSelectedCategories(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return toast.error('Please enter your email');
    setLoading(true);
    try {
      await API.post('/subscribers', { email, categories: selectedCategories });
      setSuccess(true);
      toast.success('Subscribed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to subscribe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>

        {success ? (
          <div className="subscribe-success">
            <div className="success-icon"><Check size={32} /></div>
            <h3>You're Subscribed!</h3>
            <p>You'll receive the latest news from Spocera Nard.</p>
            <button className="btn-primary" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <Mail size={28} className="modal-icon" />
              <h3>Subscribe to Spocera Nard</h3>
              <p>Get the latest news delivered to your inbox</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="category-select">
                <p className="category-label">Select your interests (optional)</p>
                <div className="category-chips">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`chip ${selectedCategories.includes(cat.id) ? 'active' : ''}`}
                      onClick={() => toggleCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary btn-full" disabled={loading}>
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
