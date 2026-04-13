import React, { useState } from 'react';
import './ContactUs.css';
import SectionHeaderLuxury from '../../components/SectionHeaderLuxury/SectionHeaderLuxury';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import lotteLogo from '../../assets/ico_logo_global_lottehotels_gold.svg';
import fourSeasonsLogo from '../../assets/Four_Seasons_Hotels_and_Resorts_Logo.svg';
import hiltonLogo from '../../assets/Hilton_Worldwide_logo.svg';
import intercontinentalLogo from '../../assets/InterContinental_wordmark.svg';
import ambassadorLogo from '../../assets/Ambassador_hotels_wordmark.svg';
import mercureLogo from '../../assets/Mercure_wordmark.svg';
import dragonCityLogo from '../../assets/Dragon_City_wordmark.svg';
import shillaLogo from '../../assets/The_Shilla_wordmark.svg';
import marriottLogo from '../../assets/Marriott_wordmark.svg';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const trustedHotels = [
    { name: 'Lotte Hotel Seoul', logo: lotteLogo },
    { name: 'Four Seasons Hotel Seoul', logo: fourSeasonsLogo },
    { name: 'Grand InterContinental Seoul Parnas', logo: intercontinentalLogo },
    { name: 'The Ambassador Seoul', logo: ambassadorLogo },
    { name: 'Grand Mercure Ambassador', logo: mercureLogo },
    { name: 'Dragon City Hotel Seoul', logo: dragonCityLogo },
    { name: 'The Shilla Seoul', logo: shillaLogo },
    { name: 'JW Marriott Hotel Seoul', logo: marriottLogo },
    { name: 'Hilton Seoul', logo: hiltonLogo },
  ];

  return (
    <div className="contact-us-page">
      <ScrollReveal as="div" immediate variant="fade-up" className="contact-hero-reveal">
        <div className="page-hero page-hero--luxury">
          <div className="page-hero-content">
            <h1>Muhammad & Kim Rent a Car Alliance</h1>
            <p>Premium Transportation Solutions for Diplomatic Delegations in South Korea</p>
          </div>
        </div>
      </ScrollReveal>

      <div className="contact-content">
        <div className="content-container">
          {/* Introduction Section */}
          <ScrollReveal as="div" delay={0}>
          <div className="intro-section">
            <p className="intro-text">
              At <strong>Muhammad & Kim Rent a Car</strong>, we specialize in providing <em>discreet, reliable, and high-end transportation services</em> tailored to the unique needs of diplomatic missions, government officials, and international delegations in South Korea. With a deep understanding of protocol, security, and confidentiality, we ensure seamless mobility for our esteemed clients.
            </p>
          </div>
          </ScrollReveal>

          {/* Why Trust Us Section */}
          <ScrollReveal as="div" delay={60}>
          <div className="why-trust-section">
            <SectionHeaderLuxury
              className="lux-section-header--compact"
              eyebrow="Diplomatic excellence"
              title="Why Trust Us for Diplomatic Transport?"
            />
            <div className="trust-features">
              <div className="trust-feature">
                <div className="checkmark-circle">
                  <svg className="checkmark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z" fill="white"/>
                  </svg>
                </div>
                <div>
                  <strong>Diplomatic Expertise</strong> – Our team is trained in handling the specific requirements of embassy staff, consulates, and visiting dignitaries.
                </div>
              </div>
              <div className="trust-feature">
                <div className="checkmark-circle">
                  <svg className="checkmark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z" fill="white"/>
                  </svg>
                </div>
                <div>
                  <strong>Elite Fleet</strong> – Luxury sedans, Bulletproof (optional), and premium SUVs, mini Buses —all meticulously maintained for safety and comfort.
                </div>
              </div>
              <div className="trust-feature">
                <div className="checkmark-circle">
                  <svg className="checkmark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z" fill="white"/>
                  </svg>
                </div>
                <div>
                  <strong>Multilingual Chauffeurs</strong> – Professional drivers fluent in English, Korean, and additional languages, with expertise in diplomatic etiquette.
                </div>
              </div>
              <div className="trust-feature">
                <div className="checkmark-circle">
                  <svg className="checkmark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z" fill="white"/>
                  </svg>
                </div>
                <div>
                  <strong>Strict Confidentiality</strong> – Discretion and privacy are paramount; all operations adhere to international standards of confidentiality.
                </div>
              </div>
              <div className="trust-feature">
                <div className="checkmark-circle">
                  <svg className="checkmark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z" fill="white"/>
                  </svg>
                </div>
                <div>
                  <strong>24/7 Support</strong> – Dedicated logistics coordinators available around the clock for urgent requests or itinerary changes.
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* Commitment Section */}
          <ScrollReveal as="div" delay={40}>
          <div className="commitment-section">
            <SectionHeaderLuxury
              className="lux-section-header--compact lux-section-header--on-dark"
              eyebrow="Our pledge"
              title="Our Commitment"
            />
            <p>
              Founded with a mission to bridge cultural and logistical gaps, Muhammad & Kim Rent a Car Alliance combines local expertise with global professionalism. Whether it's airport transfers, intra-city travel, or cross-country delegations, we deliver punctuality, luxury, and peace of mind.
            </p>
            <p className="commitment-tagline">
              <strong>Your Diplomatic Journey, Our Privilege to Serve.</strong>
            </p>
            <p>
              Contact Us today to arrange tailored transportation for your V.VIPs delegation.
            </p>
          </div>
          </ScrollReveal>

          {/* Hospitality Network Section */}
          <ScrollReveal as="div" delay={60}>
          <div className="hospitality-section">
            <SectionHeaderLuxury
              className="lux-section-header--compact"
              eyebrow="Hospitality"
              title="Our Hospitality Network"
              description="We proudly collaborate with South Korea's most prestigious hotels to ensure a seamless experience for dignitaries and elite travellers—summits, state visits, and extended stays."
            />
            <div className="trusted-brands">
              <h3 className="trusted-brands__eyebrow">Trusted by leading brands in South Korea</h3>
              <div className="hotels-grid">
                {trustedHotels.map((hotel) => (
                  <div key={hotel.name} className="hotel-item">
                    <div className="hotel-logo-wrapper">
                      <img 
                        src={hotel.logo} 
                        alt={hotel.name}
                        className="hotel-logo"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="hotel-logo-fallback" style={{ display: 'none' }}>
                        <span className="hotel-logo-fallback-text">Hotel</span>
                      </div>
                    </div>
                    <div className="hotel-name">{hotel.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* Contact Information and Form */}
          <ScrollReveal as="div" delay={80}>
          <div className="contact-section">
            <div className="contact-grid">
              <div className="contact-info">
                <h2>Contact Information</h2>
                <p className="contact-subtitle">
                  Call 24/7 All Language Friendly i.e. English, Korean, Chinese, Arabic, French, Hindi, Urdu.
                </p>
                <div className="contact-details">
                  <div className="contact-item">
                    <div className="contact-item-header">
                      <div className="contact-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" fill="white"/>
                        </svg>
                      </div>
                      <h3>Phone</h3>
                    </div>
                    <p><a href="tel:+821082828834">+82 10 8282 8834</a></p>
                    <p><a href="tel:+821042292619">+82 10 4229 2619</a></p>
                    <p><a href="tel:+821099747609">+82 10 9974 7609</a></p>
                  </div>
                  <div className="contact-item">
                    <div className="contact-item-header">
                      <div className="contact-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="white"/>
                        </svg>
                      </div>
                      <h3>Email</h3>
                    </div>
                    <p><a href="mailto:muhammadandkimcaralliance@gmail.com">muhammadandkimcaralliance@gmail.com</a></p>
                  </div>
                  <div className="contact-item">
                    <div className="contact-item-header">
                      <div className="contact-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" fill="white"/>
                          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="none"/>
                        </svg>
                      </div>
                      <h3>Social Media</h3>
                    </div>
                    <div className="social-links">
                      {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                        Instagram
                      </a>
                      <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                        <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                        Youtube
                      </a>
                      <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                        <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                        </svg>
                        Tiktok
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="contact-form-container">
                <h2>Send us a Message</h2>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Enter Your Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="ui-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Enter Your Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="ui-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Enter Your Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter Your Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="ui-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Write Your Message</label>
                    <textarea
                      name="message"
                      rows="5"
                      placeholder="Write Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      className="ui-textarea"
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="submit-button ui-btn ui-btn--primary">Send Message</button>
                </form>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

