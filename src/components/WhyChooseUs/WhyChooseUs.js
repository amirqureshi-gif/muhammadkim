import React from 'react';
import SectionHeaderLuxury from '../SectionHeaderLuxury/SectionHeaderLuxury';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      title: 'Extensive Fleet Options',
      description: 'Choose from a wide range of vehicles to match your needs and style.'
    },
    {
      id: 2,
      title: 'Exceptional Customer Service',
      description: 'Enjoy friendly, responsive support from booking to return.'
    },
    {
      id: 3,
      title: 'Convenient Locations',
      description: 'Pick up and drop off your car with ease at multiple accessible locations.'
    },
    {
      id: 4,
      title: 'Reliability And Safety',
      description: 'Count on us for well-maintained vehicles that prioritize your safety on every journey.'
    }
  ];

  return (
    <section className="why-choose-us">
      <div className="why-choose-us-container">
        <SectionHeaderLuxury
          eyebrow="Why Choose Us"
          title="Unmatched quality and service for your needs"
        />
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M5.5 11.375L9.625 15.5L16.5 6.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h4 className="feature-title">{feature.title}</h4>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

