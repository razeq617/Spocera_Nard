import { Link } from 'react-router-dom';
import './StaticPage.css';

export default function NotFoundPage() {
  return (
    <div className="static-page" style={{ textAlign: 'center', paddingTop: 120 }}>
      <div className="container">
        <h1 style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: 8 }}>404</h1>
        <p className="page-subtitle" style={{ fontSize: '1.3rem' }}>Page not found</p>
        <p style={{ marginBottom: 32 }}>The page you're looking for doesn't exist or has been moved.</p>
        <Link
          to="/"
          style={{ padding: '12px 32px', background: 'var(--primary)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 15, display: 'inline-block' }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
