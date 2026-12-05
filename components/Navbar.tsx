
"use client";

import { useState } from "react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#" className="brand" aria-label="Inventra home">
          <span className="brand-icon">I</span>
          <span className="brand-name">inventra</span>
          <span className="brand-dot">.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a href="#login" className="nav-login">
            Log in
          </a>
          <a href="#get-started" className="btn-primary nav-cta">
            Get Started <span aria-hidden="true">↗</span>
          </a>
        </div>

        <button
          type="button"
          className={`mobile-menu-toggle ${menuOpen ? "active" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav glass" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}

          <a
            href="#login"
            className="mobile-login"
            onClick={() => setMenuOpen(false)}
          >
            Log in
          </a>

          <a
            href="#get-started"
            className="btn-primary mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get Started <span aria-hidden="true">↗</span>
          </a>
        </nav>
      )}
    </header>
  );
}
