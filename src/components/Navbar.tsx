import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const phone = "9619221117";
const whatsappUrl = `https://wa.me/91${phone}?text=Hello+Suraiya+Financial+Corporation%2C+I+would+like+to+discuss+my+financial+planning+requirements.`;

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Careers", to: "/careers" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [routerState.location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Link to="/" className="brand-mark" onClick={closeMenu} aria-label="Suraiya Financial Corporation home">
          <img src="/brand-logo.png" alt="Suraiya Financial Corporation Logo" className="brand-logo" style={{ height: '60px', width: 'auto', objectFit: 'contain', borderRadius: '4px' }} />
          <span className="brand-copy">
            <strong>Suraiya Financial Corporation</strong>
            <small>Financial Expert &amp; Wealth Security Planner</small>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navLinks.map(({ label, to }) => (
            <Link key={label} to={to} onClick={closeMenu} activeProps={{ className: "nav-link-active" }}>
              {label}
            </Link>
          ))}
          <div className="nav-mobile-actions">
            <Button asChild size="sm" className="gold-button nav-cta">
              <a href="/contact">Book Consultation</a>
            </Button>
            <div className="nav-contact-row">
              <a href={`tel:${phone}`} className="nav-contact-pill" aria-label="Call Suraiya Financial Corporation">
                <Phone /> Call Now
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="nav-contact-pill nav-wa" aria-label="WhatsApp Suraiya Financial Corporation">
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>
          <Button asChild size="sm" className="gold-button nav-cta nav-cta-desktop">
            <a href="/contact">Book Consultation</a>
          </Button>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
    </header>
  );
}
