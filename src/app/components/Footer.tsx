'use client';

import Link from 'next/link';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Newsletter Section */}
        <div className="newsletter-section">
          <h2 className="newsletter-title">BE THE FIRST TO KNOW</h2>
          <p className="newsletter-description">
            Sign up for updates from mett& muse.
          </p>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your e-mail..."
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn">
              SUBSCRIBE
            </button>
          </form>
        </div>

        <div className="footer-grid">
          {/* Contact Info */}
          <div className="footer-column">
            <h3 className="footer-column-title">CONTACT US</h3>
            <p className="contact-info">+44 221 153 5580</p>
            <p className="contact-info">customercare@mettamuse.com</p>
            
            <div className="currency-section">
              <h4 className="currency-title">CURRENCY</h4>
              <select className="currency-select">
                <option>USD - US Dollar</option>
                <option>EUR - Euro</option>
                <option>GBP - British Pound</option>
              </select>
            </div>
          </div>

          {/* Main Links */}
          <div className="footer-column">
            <h3 className="footer-logo">mett& muse</h3>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/stories">Stories</Link></li>
              <li><Link href="/artisans">Artisans</Link></li>
              <li><Link href="/boutiques">Boutiques</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/compliance">EU Compliance Docs</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3 className="footer-column-title">QUICK LINKS</h3>
            <ul className="footer-links">
              <li><Link href="/orders">Orders & Shipping</Link></li>
              <li><Link href="/seller">Join Login as a Seller</Link></li>
              <li><Link href="/payment">Payment & Pricing</Link></li>
              <li><Link href="/returns">Return & Refunds</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Social & Payment */}
          <div className="footer-column">
            <h3 className="footer-column-title">FOLLOW US</h3>
            <div className="social-links">
              {['Facebook', 'Instagram', 'Twitter', 'Pinterest'].map((platform) => (
                <a key={platform} href="#" className="social-link">
                  {platform.charAt(0)}
                </a>
              ))}
            </div>
            
            <h3 className="footer-column-title payment-title">mett& muse ACCEPTS</h3>
            <div className="payment-methods">
              {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((method) => (
                <div key={method} className="payment-method">
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p className="copyright">
            Copyright © {new Date().getFullYear()} mettamuse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}