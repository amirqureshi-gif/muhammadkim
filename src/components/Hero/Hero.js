import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const HERO_BG_SLIDES = [
  'https://demo.awaikenthemes.com/novaride/wp-content/uploads/2024/08/hero-bg.jpg',
  'https://demo.awaikenthemes.com/novaride/wp-content/uploads/2024/09/hero-bg-2.jpg',
  'https://demo.awaikenthemes.com/novaride/wp-content/uploads/2024/09/hero-bg-3.jpg',
];

const Hero = () => {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    pickupDate: '',
    pickupTime: '',
    dropOffLocation: '',
  });
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIndex((i) => (i + 1) % HERO_BG_SLIDES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking form submitted:', formData);
  };

  return (
    <section className="hero" id="top">
      <div className="hero-shell">
        <div className="hero-bg" aria-hidden="true">
          {HERO_BG_SLIDES.map((url, i) => (
            <div
              key={url}
              className={`hero-slide${i === slideIndex ? ' hero-slide--active' : ''}`}
              style={{ backgroundImage: `url(${url})` }}
            />
          ))}
          <div className="hero-overlay" />
        </div>

        <div className="hero-inner">
          <div className="hero-content">
            <h3 className="hero-eyebrow">Welcome to our Premium Quality Rent a Car Service</h3>
            <h1 className="hero-title">Muhammad & Kim Rent a Car Alliance</h1>
            <p className="hero-description">
              Whether you&apos;re planning a weekend getaway, a business trip, or just need a reliable ride for the day,
              we offers a wide range of vehicles to suit your needs.
            </p>
            <div className="hero-actions">
              <Link to="/contact-us" className="hero-learn-more ui-btn ui-btn--ghost">
                <span className="hero-learn-more-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M11.6654 3.97592L1.64141 13.9999L-0.00537109 12.3531L10.0174 2.32914H1.18372V-0.00012207H13.9946V12.8108H11.6654V3.97592Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>learn more</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-booking-wrap" id="hero-rent-form">
          <div className="rent-details-card">
            <div className="rent-details-title-col">
              <h2 className="rent-details-heading">Need to Rent a Luxury Car ? Book Now</h2>
            </div>
            <div className="rent-details-form-col">
              <form className="rent-details-form" onSubmit={handleSubmit}>
                <div className="rent-details-item">
                  <label htmlFor="hero-pickup">Pickup</label>
                  <input
                    id="hero-pickup"
                    type="text"
                    name="pickupLocation"
                    placeholder="Enter Location"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
                <div className="rent-details-item">
                  <label htmlFor="hero-pickup-date">Pickup Date</label>
                  <input
                    id="hero-pickup-date"
                    type="date"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
                <div className="rent-details-item">
                  <label htmlFor="hero-pickup-time">Pickup Time</label>
                  <input
                    id="hero-pickup-time"
                    type="time"
                    name="pickupTime"
                    value={formData.pickupTime}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
                <div className="rent-details-item">
                  <label htmlFor="hero-dropoff">Drop Off</label>
                  <input
                    id="hero-dropoff"
                    type="text"
                    name="dropOffLocation"
                    placeholder="Enter Location"
                    value={formData.dropOffLocation}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
                <div className="rent-details-item rent-details-item--submit">
                  <button type="submit" className="rent-search-btn ui-btn ui-btn--primary">
                    Search
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
