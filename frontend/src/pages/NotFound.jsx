// pages/NotFound.jsx — friendly 404 page.
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <section className="hero" style={{ padding: '80px 20px' }}>
      <Seo title="Page not found" />
      <p className="eyebrow">Error 404</p>
      <h1>We couldn't find that page</h1>
      <p>The link may be old or mistyped. Let's get you back on track.</p>
      <div className="hero-actions">
        <Link to="/" className="btn-primary">Go to Home</Link>
        <Link to="/contact" className="btn-secondary">Contact Us</Link>
      </div>
    </section>
  );
}
