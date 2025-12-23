'use client';

import { useState } from 'react';
import Link from 'next/link';
import '../styles/header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link href="/" className="logo">
            <div className="logo-icon"></div>
            <span>mett& muse</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link href="/shop" className="nav-link">SHOP</Link>
            <Link href="/skills" className="nav-link">SKILLS</Link>
            <Link href="/stories" className="nav-link">STORIES</Link>
            <Link href="/about" className="nav-link">ABOUT</Link>
            <Link href="/contact" className="nav-link">CONTACT US</Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMenuOpen ? 'active' : ''}`}>
          <Link href="/shop" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>SHOP</Link>
          <Link href="/skills" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>SKILLS</Link>
          <Link href="/stories" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>STORIES</Link>
          <Link href="/about" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>ABOUT</Link>
          <Link href="/contact" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>CONTACT US</Link>
        </nav>
      </div>
    </header>
  );
}