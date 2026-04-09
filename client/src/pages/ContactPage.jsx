import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import './StaticPage.css';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    // TODO: Connect to a backend endpoint or email service
    setTimeout(() => {
      toast.success('Message sent! We\'ll get back to you soon.');
      setForm({ name: '', email: '', subject: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="static-page">
      <div className="container">
        <div className="breadcrumb" style={{ marginBottom: 24 }}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>Contact</span>
        </div>

        <h1>Contact Us</h1>
        <p className="page-subtitle">We'd love to hear from you.</p>

        <p>
          Whether you have a question about our platform, need support, or want to explore
          partnership opportunities, feel free to reach out using the form below or email us
          directly at <a href="mailto:hello@spoceranard.com">hello@spoceranard.com</a>.
        </p>

        <form onSubmit={handleSubmit} style={{ marginTop: 32 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                style={{ padding: '10px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 15 }}
              />
            </div>
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                style={{ padding: '10px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 15 }}
              />
            </div>
          </div>
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
            <label style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Subject</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              style={{ padding: '10px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 15 }}
            />
          </div>
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 24 }}>
            <label style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Message *</label>
            <textarea
              rows={6}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              style={{ padding: '10px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 15, resize: 'vertical' }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{ padding: '12px 32px', background: 'var(--primary)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 15, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <p className="last-updated">Last updated: April 2026</p>
      </div>
    </div>
  );
}
