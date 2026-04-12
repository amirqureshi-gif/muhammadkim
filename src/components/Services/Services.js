import React from 'react';
import SectionHeaderLuxury from '../SectionHeaderLuxury/SectionHeaderLuxury';
import imgVanCategory from '../../assets/fleet/benz-sprinter-519d.jpg';
import './Services.css';

/* Luxury / sedan: Unsplash CDN. Van: same Sprinter asset as live site fleet (muhammadkimcar.live). */
const CATEGORY_IMAGES = {
  luxury:
    'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=900&h=560&q=80',
  van: imgVanCategory,
  sedan:
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&h=560&q=80',
};

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Diplomatic & Government Transportation',
      description:
        'Protocol-compliant vehicle solutions for embassies and consulates - Bulletproof VIP fleets with trained security drivers - Discreet airport transfers with meet-and-greet services',
    },
    {
      id: 2,
      title: 'Luxury Corporate Rentals',
      description:
        'Executive sedan packages for business travelers - Premium SUV fleets for corporate delegations - Chauffeur services with multilingual drivers',
    },
    {
      id: 3,
      title: 'Hotel & Hospitality Partnerships',
      description:
        'Exclusive transportation for guests of 5-star hotel partners - Concierge-level coordination with top resorts - Seamless luggage and itinerary management',
    },
    {
      id: 4,
      title: 'Long-Term Rental Solutions',
      description:
        'Monthly leasing options for diplomatic staff - Customized maintenance packages - 24/7 roadside assistance',
    },
    {
      id: 5,
      title: 'Interpreters in Multilingual',
      description:
        'We also provide interpreters in Multilingual i.e English, Korean, chinese, French, Arabic, Hindi, Urdu etc.',
    },
    {
      id: 6,
      title: 'Special Event Mobility',
      description:
        'Red carpet event transportation - Wedding and celebration fleets - Conference and summit shuttle services',
    },
  ];

  const serviceCategories = [
    { id: 1, name: 'Luxury car', image: CATEGORY_IMAGES.luxury, imageAlt: 'Luxury executive vehicle' },
    { id: 2, name: 'Van Vehicle', image: CATEGORY_IMAGES.van, imageAlt: 'Premium van transport' },
    { id: 3, name: 'Sedan Car', image: CATEGORY_IMAGES.sedan, imageAlt: 'Luxury sedan' },
  ];

  return (
    <section className="services">
      <div className="services-container">
        <SectionHeaderLuxury
          eyebrow="Our Services"
          title="Our Extensive Rental Services"
          description="Discover a curated suite of premium mobility—chauffeured transfers, diplomatic-ready fleets, and bespoke rental plans for travellers who expect discretion, comfort, and impeccable standards at every mile."
        />
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <h4 className="service-title">{service.title}</h4>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
        <div className="service-categories">
          {serviceCategories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="category-image-wrap">
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  className="category-image"
                  width={900}
                  height={560}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h4 className="category-name">{category.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
