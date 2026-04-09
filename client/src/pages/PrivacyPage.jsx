import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './StaticPage.css';

export default function PrivacyPage() {
  return (
    <div className="static-page">
      <div className="container">
        <div className="breadcrumb" style={{ marginBottom: 24 }}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>Privacy Policy</span>
        </div>

        <h1>Privacy Policy</h1>
        <p className="page-subtitle">How we collect, use, and protect your information.</p>

        <h2>Information We Collect</h2>
        <ul>
          <li><strong>Newsletter subscriptions</strong> — If you subscribe to our newsletter, we collect your email address and selected category preferences.</li>
          <li><strong>Usage data</strong> — We collect anonymous analytics such as page views and browsing patterns to improve our platform.</li>
          <li><strong>Cookies</strong> — We use essential cookies for authentication and session management.</li>
        </ul>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>To deliver newsletter updates based on your selected categories.</li>
          <li>To improve our content and user experience through analytics.</li>
          <li>To authenticate admin users and manage the platform.</li>
        </ul>

        <h2>Data Sharing</h2>
        <p>
          We do not sell or rent your personal information to third parties. We may share
          anonymized, aggregated data for analytical purposes only.
        </p>

        <h2>Data Security</h2>
        <p>
          We implement industry-standard security measures including encrypted passwords (bcrypt),
          JWT-based authentication, and secure data transmission (HTTPS) to protect your information.
        </p>

        <h2>Your Rights</h2>
        <ul>
          <li>Request access to the personal data we hold about you.</li>
          <li>Request deletion of your personal data.</li>
          <li>Unsubscribe from our newsletter at any time.</li>
        </ul>

        <h2>Contact</h2>
        <p>
          If you have questions about this privacy policy, contact us at{' '}
          <a href="mailto:privacy@spoceranard.com">privacy@spoceranard.com</a>.
        </p>

        <p className="last-updated">Last updated: April 2026</p>
      </div>
    </div>
  );
}
