import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../ScrollReveal/ScrollReveal';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <ScrollReveal as="div" className="footer-scroll-reveal" delay={0}>
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>legal policy</h3>
            <ul>
              <li><Link to="/terms">Term & Condition</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>quick links</h3>
            <ul>
              <li><Link to="/">Car Rental</Link></li>
              <li><Link to="/attractions">Attractions</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
              <li>
                <a href="https://www.agoda.com/" rel="noopener noreferrer">
                  Hotel and Flights
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Subscribe to the Newsletters</h3>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input ui-input"
              />
              <button type="submit" className="newsletter-button ui-btn ui-btn--gold">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Muhammadkimcar . All rights reserved.</p>
        </div>
      </div>
      </ScrollReveal>
    </footer>
  );
};

export default Footer;

