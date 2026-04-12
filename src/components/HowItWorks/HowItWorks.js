import React from 'react';
import SectionHeaderLuxury from '../SectionHeaderLuxury/SectionHeaderLuxury';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: 'Browse And Select',
      description: 'Explore our diverse selection of high-end vehicles, choose your preferred pick-up location, Pick-up date, Pick-up time, Drop-off location and put your needful extra requirements in the (write your message) box.'
    },
    {
      id: 2,
      title: 'Book And Confirm',
      description: 'After selection of vehicle, putting your detail with your email address, a confirmation email will be sent to your email address.'
    },
    {
      id: 3,
      title: 'Book And Enjoy',
      description: 'after receiving confirmation email, your desired car will welcome you at your desired location before your mentioned time.'
    }
  ];

  return (
    <section className="how-it-works">
      <div className="how-it-works-container">
        <SectionHeaderLuxury
          eyebrow="How It Works"
          title="Streamlined processes for a hassle-free experience"
          description="Our refined process ensures a seamless car rental journey—from first enquiry to return—with attentive coordination and flexible pick-up and drop-off arrangements."
        />
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={step.id} className="step-card">
              <div className="step-number">{index + 1}</div>
              <h4 className="step-title">{step.title}</h4>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="stats-section">
          <div className="stat-item">
            <div className="stat-number">200k + </div>
            <div className="stat-label">Trusted worldwide · global clients</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

