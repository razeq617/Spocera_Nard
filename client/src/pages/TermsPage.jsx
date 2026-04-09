import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './StaticPage.css';

export default function TermsPage() {
  return (
    <div className="static-page">
      <div className="container">
        <div className="breadcrumb" style={{ marginBottom: 24 }}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>Terms of Service</span>
        </div>

        <h1>Terms of Service</h1>
        <p className="page-subtitle">By using Spocera Nard, you agree to these terms.</p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using the Spocera Nard platform, you accept and agree to be bound by these
          Terms of Service. If you do not agree, please do not use our services.
        </p>

        <h2>2. Use of Service</h2>
        <p>
          Spocera Nard provides an AI-curated news aggregation and rewriting service. You may browse,
          read, and share articles for personal, non-commercial use. You agree not to:
        </p>
        <ul>
          <li>Attempt to gain unauthorized access to our systems or admin panel.</li>
          <li>Use automated tools to scrape or bulk-download content from our platform.</li>
          <li>Reproduce or redistribute our rewritten content without attribution.</li>
          <li>Interfere with the proper functioning of the platform.</li>
        </ul>

        <h2>3. Content</h2>
        <p>
          Our articles are AI-rewritten versions of news from third-party sources. While we strive
          for accuracy, we do not guarantee the completeness or reliability of any article. Original
          sources are always linked for verification.
        </p>

        <h2>4. Newsletter Subscriptions</h2>
        <p>
          By subscribing to our newsletter, you consent to receiving email updates. You may
          unsubscribe at any time through the link provided in each email or by contacting us.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          Spocera Nard is provided "as is" without warranties of any kind. We shall not be liable for
          any damages arising from the use of our service or the content provided therein.
        </p>

        <h2>6. Changes to Terms</h2>
        <p>
          We reserve the right to update these terms at any time. Continued use of the platform
          after changes constitutes acceptance of the updated terms.
        </p>

        <h2>7. Contact</h2>
        <p>
          For questions about these terms, contact us at{' '}
          <a href="mailto:legal@spoceranard.com">legal@spoceranard.com</a>.
        </p>

        <p className="last-updated">Last updated: April 2026</p>
      </div>
    </div>
  );
}
