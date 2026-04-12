import React from 'react';
import SectionHeaderLuxury from '../SectionHeaderLuxury/SectionHeaderLuxury';
import ScrollReveal from '../ScrollReveal/ScrollReveal';
import imgSprinter519d from '../../assets/fleet/benz-sprinter-519d.jpg';
import imgGenesisG90 from '../../assets/fleet/genesis-g90-limousine.jpg';
import imgBenzS500 from '../../assets/fleet/benz-s500.png';
import imgSprinter319d from '../../assets/fleet/benz-sprinter-319d.jpg';
import imgCarnival from '../../assets/fleet/carnival-high-limousine.jpg';
import imgSolati from '../../assets/fleet/hyundai-solati.jpg';
import imgStaria from '../../assets/fleet/staria-lounge-limousine.jpg';
import './Fleet.css';

const Fleet = () => {
  const vehicles = [
    {
      id: 1,
      category: 'Van',
      name: 'Benz Sprinter 519D',
      image: imgSprinter519d,
      imageAlt: 'Benz Sprinter 519D',
      airportPrice: '$350',
      perDayPrice: '$700'
    },
    {
      id: 2,
      category: 'Luxury Car',
      name: 'Genesis G90 Limousine [Long Wheel]',
      image: imgGenesisG90,
      imageAlt: 'Genesis G90 Limousine',
      airportPrice: '$250',
      perDayPrice: '$500'
    },
    {
      id: 3,
      category: 'Luxury Car',
      name: 'Benz S500',
      image: imgBenzS500,
      imageAlt: 'Mercedes-Benz S500',
      airportPrice: '$350',
      perDayPrice: '$700'
    },
    {
      id: 4,
      category: 'Van',
      name: 'Benz Sprinter 319D',
      image: imgSprinter319d,
      imageAlt: 'Benz Sprinter 319D',
      airportPrice: '$270',
      perDayPrice: '$600'
    },
    {
      id: 5,
      category: 'Luxury Car',
      name: 'All-New Carnival High Limousine',
      image: imgCarnival,
      imageAlt: 'All-New Carnival High Limousine',
      airportPrice: '$150',
      perDayPrice: '$330'
    },
    {
      id: 6,
      category: 'Van',
      name: 'Hyundai Solati',
      image: imgSolati,
      imageAlt: 'Hyundai Solati',
      airportPrice: '$230',
      perDayPrice: '$500'
    },
    {
      id: 7,
      category: 'Van',
      name: 'Staria Lounge Limousine',
      image: imgStaria,
      imageAlt: 'Staria Lounge Limousine',
      airportPrice: '$100',
      perDayPrice: '$250'
    }
  ];

  return (
    <section className="fleet">
      <div className="fleet-container">
        <SectionHeaderLuxury
          eyebrow="Our Fleets"
          title="Explore Our Latest and Premium Quality Cars, SUVs, and Mini Buses"
        />
        <div className="vehicles-grid">
          {vehicles.map((vehicle, index) => (
            <ScrollReveal
              key={vehicle.id}
              as="div"
              className="vehicle-card-reveal"
              delay={index * 55}
            >
            <div className="vehicle-card">
              <div className="vehicle-card-media">
                <div className="vehicle-image-wrap">
                  <img
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    className="vehicle-image"
                    width={1024}
                    height={768}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="vehicle-image-shade" aria-hidden="true" />
                </div>
                <span className="vehicle-category">{vehicle.category}</span>
              </div>
              <div className="vehicle-info">
                <h4 className="vehicle-name">{vehicle.name}</h4>
                <div className="vehicle-pricing">
                  <div className="price-item">
                    <span className="price-label">Airport</span>
                    <span className="price-value">{vehicle.airportPrice}</span>
                  </div>
                  <div className="price-item price-item--accent">
                    <span className="price-label">Per Day</span>
                    <span className="price-value">{vehicle.perDayPrice}</span>
                  </div>
                </div>
                <button type="button" className="book-vehicle-button">
                  Book this vehicle
                </button>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;

