import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeaderLuxury from '../SectionHeaderLuxury/SectionHeaderLuxury';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: 'Excellent service from start to finish! The booking process was smooth, and the car was clean and reliable. Will definitely rent again!',
      author: 'Leslie Alexander'
    },
    {
      id: 2,
      text: 'I was impressed by how friendly and professional the staff were. Pick-up was quick, and the car performed perfectly throughout my trip',
      author: 'Alis White'
    },
    {
      id: 3,
      text: 'They have a great range of vehicles and very fair pricing. It made my travel experience stress-free. Highly recommended!',
      author: 'Floyd Miles'
    },
    {
      id: 4,
      text: 'MuhammadKimCar has become my go-to for rentals. Reliable cars, easy locations, and top-notch customer care every time',
      author: 'Annette Black'
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <SectionHeaderLuxury
          className="lux-section-header--compact testimonials-section-header"
          eyebrow="Testimonials"
          title="Customer's feedback"
        />
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-text">
                <p>{testimonial.text}</p>
              </div>
              <div className="testimonial-author">
                <strong>{testimonial.author}</strong>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonials-cta">
          <div className="testimonials-cta__glow" aria-hidden="true" />
          <div className="testimonials-cta__inner">
            <span className="testimonials-cta__eyebrow">Your next journey</span>
            <p className="testimonials-cta__headline">
              Reserve your premium ride with{' '}
              <span className="testimonials-cta__brand">Muhammad &amp; Kim Rent a Car Alliance</span>
              , South Korea—and experience the difference.
            </p>
            <div className="testimonials-cta__actions">
              <Link to="/contact-us" className="testimonials-cta__btn testimonials-cta__btn--primary">
                Contact us
              </Link>
              <Link to="/#hero-rent-form" className="testimonials-cta__btn testimonials-cta__btn--ghost">
                Book a rental
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

