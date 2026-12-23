import { socials } from "@/data/socials";
import { SocialIcon } from "./SocialIcon";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/data/business";

const phone1 = "9619221117";


export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Column 1 — Brand */}
        <div>
          <Link to="/" className="brand-mark footer-brand" aria-label="Suraiya Financial Corporation home">
            <img src="/brand-logo.png" alt="Suraiya Financial Corporation Logo" className="brand-logo" style={{ height: '60px', width: 'auto', objectFit: 'contain', borderRadius: '4px' }} />
            <span className="brand-copy footer-brand-copy">
              <strong className="footer-brand-title">Suraiya Financial Corporation</strong>
              <small className="footer-brand-subtitle">Financial Expert &amp; Wealth Security Planner</small>
            </span>
          </Link>
          <p>Thoughtful financial planning for the life you want to build.</p>
          <div className="footer-social-links">{socials.map(s =>
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}><SocialIcon name={s.icon} /></a>
          )}</div>
        </div>

        {/* Column 2 — Quick Links */}
        <div>
          <p className="footer-col-heading">Quick Links</p>
          <nav className="footer-nav" aria-label="Footer quick links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </nav>
        </div>

        {/* Column 3 — Services */}
        <div>
          <p className="footer-col-heading">Financial Solutions</p>
          <nav className="footer-nav" aria-label="Footer services links">
            <Link to="/offerings/$slug" params={{ slug: "health-insurance" }}>Health Insurance</Link>
            <Link to="/offerings/$slug" params={{ slug: "term-insurance" }}>Term Insurance</Link>
            <Link to="/offerings/$slug" params={{ slug: "motor-insurance" }}>Motor Insurance</Link>
            <Link to="/offerings/$slug" params={{ slug: "mutual-funds" }}>Mutual Funds</Link>
            <Link to="/services">All Services</Link>
          </nav>
        </div>

        {/* Column 4 — Contact & Social */}
        <div className="footer-contact-col">
          <p className="footer-col-heading">Contact & Connect</p>
          <div className="footer-contact">
            <a href={`tel:${phone1}`} className="footer-phone">
              <Phone />
              <span>{phone1}</span>
            </a>

            <a href={`mailto:${business.email}`} className="footer-phone">
              <Mail />
              <span>{business.email}</span>
            </a>

            <div className="footer-address">
              <MapPin />
              <address>
                3rd Floor, Diwadkar Building,<br />
                Shivaji Chowk, Near Station,<br />
                Above Agarwal Eye Clinic, Kalyan West
              </address>
            </div>
            

          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 Suraiya Financial Corporation. All Rights Reserved.</span>
        <Link to="/privacy-policy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
