import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="glass shadow-sm sticky top-0 z-50">
      <div className="container header-inner">
        <Link to="/" className="logo-text">
          Oluchi <span className="logo-accent">Grace</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/about" className="nav-link">About Us</Link>
          <Link to="/services" className="nav-link">Services</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/cart" className="cart-icon-link">
            <ShoppingCart className="w-6 h-6" />
            <span className="cart-badge">0</span>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="mobile-controls">
          <Link to="/cart" className="cart-icon-link mobile-cart">
            <ShoppingCart size={22} />
            <span className="cart-badge">0</span>
          </Link>
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'mobile-menu--open' : ''}`}>
        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
        <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
        <Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
        <Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
      </div>

      <style>{`
        header { border-bottom: 1px solid #eee; }
        .header-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          padding-bottom: 1rem;
        }
        .logo-text { font-size: 1.5rem; font-weight: 700; color: #2e7d32; white-space: nowrap; }
        .logo-accent { color: #d32f2f; }
        .desktop-nav {
          display: flex;
          gap: 2rem;
          align-items: center;
          font-weight: 500;
        }
        .nav-link { transition: color 0.2s; }
        .nav-link:hover { color: #2e7d32; }
        .cart-icon-link { position: relative; display: flex; align-items: center; }
        .cart-badge {
          position: absolute;
          top: -8px;
          right: -10px;
          background-color: #d32f2f;
          color: white;
          font-size: 0.65rem;
          border-radius: 9999px;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }
        .mobile-controls { display: none; align-items: center; gap: 1rem; }
        .menu-toggle { display: flex; align-items: center; justify-content: center; }
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 0;
          font-weight: 500;
          background: white;
          border-top: 1px solid #f3f4f6;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s ease;
        }
        .mobile-menu--open {
          display: flex;
          max-height: 400px;
          padding: 1rem 1.5rem;
          gap: 0.25rem;
        }
        .mobile-menu a {
          padding: 0.75rem 0;
          border-bottom: 1px solid #f3f4f6;
          transition: color 0.2s;
        }
        .mobile-menu a:last-child { border-bottom: none; }
        .mobile-menu a:hover { color: #2e7d32; }

        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .mobile-controls { display: flex; }
          .mobile-menu { display: flex; }
          .logo-text { font-size: 1.3rem; }
        }
        @media (min-width: 769px) {
          .mobile-menu { display: none !important; }
          .mobile-controls { display: none !important; }
        }
      `}</style>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-brand">Oluchi Grace</h3>
          <p className="footer-desc">
            Exquisite clothing and footwear collections curated for elegance and comfort.
          </p>
        </div>
        <div>
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="footer-heading">Contact Info</h4>
          <ul className="footer-contact">
            <li><Phone size={16} /> +234 800 000 0000</li>
            <li><Mail size={16} /> oluchigrace@example.com</li>
            <li><MapPin size={16} /> Lagos, Nigeria</li>
          </ul>
        </div>
        <div>
          <h4 className="footer-heading">Secure Payment</h4>
          <p className="footer-desc" style={{ marginBottom: '1rem' }}>We accept all major debit cards.</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div className="payment-icon"></div>
            <div className="payment-icon"></div>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        &copy; {new Date().getFullYear()} Oluchi Grace Collections. All rights reserved.
      </div>
      <style>{`
        .footer-section {
          background-color: #f3f4f6;
          border-top: 1px solid #e5e7eb;
          padding-top: 3rem;
          padding-bottom: 2rem;
          margin-top: 5rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 3rem;
        }
        .footer-brand { font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: #2e7d32; }
        .footer-heading { font-weight: 700; margin-bottom: 1rem; }
        .footer-desc { font-size: 0.875rem; color: #4b5563; }
        .footer-links { font-size: 0.875rem; color: #4b5563; }
        .footer-links li + li { margin-top: 0.5rem; }
        .footer-links a:hover { color: #2e7d32; }
        .footer-contact { font-size: 0.875rem; color: #4b5563; }
        .footer-contact li { display: flex; align-items: center; gap: 0.5rem; }
        .footer-contact li + li { margin-top: 0.75rem; }
        .payment-icon {
          width: 2.5rem;
          height: 1.5rem;
          background: white;
          border-radius: 4px;
          border: 1px solid #d1d5db;
        }
        .footer-bottom {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid #e5e7eb;
          text-align: center;
          font-size: 0.75rem;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }
          .footer-section { margin-top: 3rem; padding-top: 2rem; }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .footer-section { margin-top: 2rem; }
          .footer-bottom { margin-top: 1.5rem; padding-top: 1.5rem; }
        }
      `}</style>
    </footer>
  );
};
