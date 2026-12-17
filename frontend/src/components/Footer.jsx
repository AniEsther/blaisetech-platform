// components/Footer.jsx — multi-column footer with real contact details,
// social links and legal links. Edit the details in src/siteConfig.js.
import { Link } from 'react-router-dom';
import siteConfig from '../siteConfig';
import { InstagramIcon, WhatsAppIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon, ClockIcon } from './Icons';

export default function Footer() {
  const c = siteConfig;
  const tel = c.PHONE.replace(/\s+/g, '');
  return (
    <footer className="footer">
      <div className="footer-top-accent" />
      <div className="footer-inner">
        <div>
          <span className="footer-brand">Blaise<span>tech</span> Global Resources</span>
          <p>
            Electrical installation, solar energy systems, maintenance, and
            emergency electrical services for homes, offices, and industries
            across Enugu State and beyond.
          </p>
          <div className="footer-social">
            {c.INSTAGRAM && <a href={`https://instagram.com/${c.INSTAGRAM}`} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>}
            {c.FACEBOOK && <a href={c.FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>}
            {c.WHATSAPP && <a href={`https://wa.me/${c.WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>}
            {c.EMAIL && <a href={`mailto:${c.EMAIL}`} aria-label="Email"><MailIcon /></a>}
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/careers">Careers</Link></li>
          </ul>
        </div>

        <div>
          <h4>Support</h4>
          <ul className="footer-links">
            <li><Link to="/emergency">Emergency Service</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/login">My Account</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4>Get In Touch</h4>
          <div className="footer-contact-item"><span className="ico"><PinIcon /></span><span>{c.ADDRESS_LINES.join(', ')}</span></div>
          {c.EMAIL && <div className="footer-contact-item"><span className="ico"><MailIcon /></span><a href={`mailto:${c.EMAIL}`}>{c.EMAIL}</a></div>}
          {c.PHONE && <div className="footer-contact-item"><span className="ico"><PhoneIcon /></span><a href={`tel:${tel}`}>{c.PHONE}</a></div>}
          <div className="footer-contact-item"><span className="ico"><ClockIcon /></span><span>Mon – Sat: 8am – 6pm · Emergency: 24/7</span></div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {c.NAME}. All rights reserved.</span>
        <span className="footer-legal"><Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link></span>
      </div>
    </footer>
  );
}
