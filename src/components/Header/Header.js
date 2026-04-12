import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logoVideo from '../../logo.mp4';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <video
            className="logo-video"
            autoPlay
            loop
            muted
            playsInline
            src={logoVideo}
            alt="MUHAMMADKIMCAR Logo"
          />
        </Link>
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            onClick={closeMenu}
          >
            Car Rental
          </NavLink>
          <NavLink
            to="/attractions"
            className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            onClick={closeMenu}
          >
            Attractions
          </NavLink>
          <NavLink
            to="/contact-us"
            className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            onClick={closeMenu}
          >
            Contact Us
          </NavLink>
          <a
            href="https://www.agoda.com/"
            className="nav-link"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Hotel and Flights
          </a>
        </nav>
        <div className="header-actions">
          <Link to="/#hero-rent-form" className="book-rental-btn" onClick={closeMenu}>
            <span className="book-rental-text">book a rental</span>
            <span className="book-rental-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M7 17L17 7M17 7H7M17 7V17"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
          <button type="button" className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
