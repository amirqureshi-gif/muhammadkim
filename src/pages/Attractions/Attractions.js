import React, { useState } from 'react';
import './Attractions.css';
import attractionHeroVideo from '../../attraction-hero.mp4';
import SectionHeaderLuxury from '../../components/SectionHeaderLuxury/SectionHeaderLuxury';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import { submitTripBookingEmail } from '../../utils/submitTripBookingEmail';

const Attractions = () => {
  const [selectedAttraction, setSelectedAttraction] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState({ type: null, text: '' });
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    pickupAddress: '',
    pickupDate: '',
    pickupTime: '',
    dropOffAddress: '',
    message: ''
  });

  const attractions = [
    {
      id: 1,
      name: 'Gyeongbokgung Palace',
      category: 'Historic Site',
      image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop'
      ],
      description: 'The largest and most beautiful of the Five Grand Palaces built during the Joseon Dynasty. Gyeongbokgung Palace is a magnificent example of traditional Korean architecture and houses the National Palace Museum and National Folk Museum.'
    },
    {
      id: 2,
      name: 'N Seoul Tower',
      category: 'Modern Attraction',
      image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&auto=format&fit=crop'
      ],
      description: 'Also known as Namsan Tower, this iconic landmark offers panoramic views of Seoul. The tower features observation decks, restaurants, and the famous "Locks of Love" where couples attach padlocks as a symbol of their love.'
    },
    {
      id: 3,
      name: 'Bukchon Hanok Village',
      category: 'Cultural Site',
      image: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1493804714600-6edb2cdb240b?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1200&auto=format&fit=crop'
      ],
      description: 'A traditional Korean village with hundreds of preserved hanok (traditional Korean houses). Visitors can experience traditional Korean culture, visit museums, and enjoy tea ceremonies in this historic neighborhood.'
    },
    {
      id: 4,
      name: 'DMZ (Demilitarized Zone)',
      category: 'Historic Site',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&auto=format&fit=crop'
      ],
      description: 'The border between North and South Korea, offering a unique glimpse into Korean history. Tours include visits to the Joint Security Area, tunnels, and observation points with views into North Korea.'
    },
    {
      id: 5,
      name: 'Jeju Island',
      category: 'Natural Beauty',
      image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1471922694854-ff1b63b20054?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop'
      ],
      description: 'Korea\'s largest island, known as the "Island of the Gods." Features stunning volcanic landscapes, beautiful beaches, waterfalls, and unique lava tube caves. A UNESCO World Heritage site with breathtaking natural beauty.'
    },
    {
      id: 6,
      name: 'Myeongdong Shopping District',
      category: 'Modern Attraction',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200&auto=format&fit=crop'
      ],
      description: 'Seoul\'s premier shopping and entertainment district. Famous for its street food, cosmetics stores, fashion boutiques, and vibrant nightlife. A must-visit destination for shopping enthusiasts.'
    },
    {
      id: 7,
      name: 'Seoraksan National Park',
      category: 'Natural Beauty',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&auto=format&fit=crop'
      ],
      description: 'One of Korea\'s most beautiful mountain ranges, featuring dramatic peaks, crystal-clear streams, and ancient Buddhist temples. Perfect for hiking, photography, and experiencing Korea\'s natural splendor.'
    },
    {
      id: 8,
      name: 'Lotte World Tower',
      category: 'Modern Attraction',
      image: 'https://images.unsplash.com/photo-1496564203457-11bb12075d90?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1496564203457-11bb12075d90?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200&auto=format&fit=crop'
      ],
      description: 'The tallest building in South Korea, standing at 555 meters. Features observation decks, luxury shopping, fine dining restaurants, and the Lotte World Adventure theme park. A symbol of modern Seoul.'
    },
    {
      id: 9,
      name: 'Busan Haeundae Beach',
      category: 'Natural Beauty',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1471922694854-ff1b63b20054?w=1200&auto=format&fit=crop'
      ],
      description: 'Korea\'s most famous beach, stretching 1.5 kilometers along the coast. Popular for swimming, water sports, and beach festivals. The area also features luxury hotels, restaurants, and vibrant nightlife.'
    }
  ];

  const timeSlots = [
    '-- Select Time --',
    '08:00 AM',
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
    '06:00 PM',
    '07:00 PM',
    '08:00 PM'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormFeedback({ type: null, text: '' });

    const accessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;
    if (!accessKey || !String(accessKey).trim()) {
      setFormFeedback({
        type: 'error',
        text:
          'Email delivery is not set up yet. Add REACT_APP_WEB3FORMS_ACCESS_KEY in .env.local (see .env.example) and register your inbox at web3forms.com.',
      });
      return;
    }

    setFormSubmitting(true);
    try {
      await submitTripBookingEmail(formData, accessKey.trim());
      setFormFeedback({
        type: 'success',
        text: 'Thank you! Your booking was sent. We will contact you soon to confirm your trip.',
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        pickupAddress: '',
        pickupDate: '',
        pickupTime: '',
        dropOffAddress: '',
        message: '',
      });
    } catch (err) {
      setFormFeedback({
        type: 'error',
        text: err?.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setFormSubmitting(false);
    }
  };

  const openModal = (attraction) => {
    setSelectedAttraction(attraction);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedAttraction(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedAttraction && selectedAttraction.images) {
      setCurrentImageIndex((prev) => 
        prev === selectedAttraction.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedAttraction && selectedAttraction.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedAttraction.images.length - 1 : prev - 1
      );
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="attractions-page">
      <ScrollReveal as="header" className="attractions-hero" immediate aria-label="Attractions">
        <video
          className="attractions-hero__video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={attractionHeroVideo} type="video/mp4" />
        </video>
        <div className="attractions-hero__content">
          <p className="attractions-hero__eyebrow">South Korea</p>
          <h1>Attractions</h1>
          <p className="attractions-hero__lede">Discover iconic destinations and hidden gems—with chauffeured comfort from door to door.</p>
        </div>
      </ScrollReveal>

      <div className="attractions-content">
        <div className="content-container">
          <ScrollReveal as="div" delay={0}>
          <div className="attractions-intro">
            <SectionHeaderLuxury
              eyebrow="Destinations"
              title="Explore South Korea with Us"
              description="Experience the beauty and culture of South Korea with our premium car rental services—whether historic sites, modern landmarks, or scenic escapes—with reliable, discreet transportation for a memorable journey."
            />
          </div>
          </ScrollReveal>

          <ScrollReveal as="div" delay={50}>
          <div className="attractions-grid">
            {attractions.map((attraction) => (
              <div 
                key={attraction.id} 
                className="attraction-card"
                onClick={() => openModal(attraction)}
              >
                <div className="attraction-image-wrapper">
                  <img 
                    src={attraction.image} 
                    alt={attraction.name}
                    className="attraction-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x250?text=' + encodeURIComponent(attraction.name);
                    }}
                  />
                  <div className="attraction-category">{attraction.category}</div>
                </div>
                <div className="attraction-content">
                  <h3>{attraction.name}</h3>
                  <p className="attraction-preview">{attraction.description.substring(0, 100)}...</p>
                  <button className="view-details-btn ui-btn ui-btn--primary">View Details</button>
                </div>
              </div>
            ))}
          </div>
          </ScrollReveal>

          {/* Booking Form Section */}
          <ScrollReveal as="div" delay={80}>
          <div className="booking-section">
            <div className="booking-header">
              <SectionHeaderLuxury
                className="lux-section-header--compact"
                eyebrow="Reservations"
                title="Book Your Trip Now"
                description="Share your itinerary and preferences below—we will confirm your chauffeured transport to any attraction across South Korea."
              />
            </div>
            <form className="booking-form" onSubmit={handleSubmit}>
              {/* First Row - 3 Fields */}
              <div className="form-row form-row-three">
                <div className="form-group form-group-fullname">
                  <label>Enter Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
                <div className="form-group form-group-email">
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
                <div className="form-group form-group-phone">
                  <label>Enter Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
              </div>

              {/* Second Row - 3 Fields */}
              <div className="form-row form-row-three">
                <div className="form-group form-group-pickup-address">
                  <label>Pickup Address</label>
                  <input
                    type="text"
                    name="pickupAddress"
                    placeholder="Pickup Address"
                    value={formData.pickupAddress}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
                <div className="form-group form-group-pickup-date">
                  <label>Pickup Date <span className="date-hint">(mm/dd/yyyy)</span></label>
                  <input
                    type="date"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleChange}
                    className="ui-input"
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group form-group-dropoff-address">
                  <label>Drop Off Address</label>
                  <input
                    type="text"
                    name="dropOffAddress"
                    placeholder="Drop Off Address"
                    value={formData.dropOffAddress}
                    onChange={handleChange}
                    className="ui-input"
                    required
                  />
                </div>
              </div>

              {/* Third Row - 2 Fields */}
              <div className="form-row form-row-two">
                <div className="form-group form-group-pickup-time">
                  <label>Pickup Time</label>
                  <select
                    name="pickupTime"
                    value={formData.pickupTime}
                    onChange={handleChange}
                    className="ui-select"
                    required
                  >
                    {timeSlots.map((time, index) => (
                      <option key={index} value={time === '-- Select Time --' ? '' : time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group form-group-message">
                  <label>Write Your Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Write Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    className="ui-textarea"
                  ></textarea>
                </div>
              </div>

              {formFeedback.text && (
                <p
                  className={`form-submit-feedback ${formFeedback.type === 'success' ? 'form-submit-feedback--success' : 'form-submit-feedback--error'}`}
                  role="alert"
                >
                  {formFeedback.text}
                </p>
              )}
              <button
                type="submit"
                className="submit-booking-btn ui-btn ui-btn--primary"
                disabled={formSubmitting}
              >
                {formSubmitting ? 'Sending…' : 'Book Now'}
              </button>
            </form>
          </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Modal for Attraction Details */}
      {selectedAttraction && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-image-wrapper">
              {selectedAttraction.images && selectedAttraction.images.length > 0 ? (
                <>
                  <img 
                    src={selectedAttraction.images[currentImageIndex]} 
                    alt={`${selectedAttraction.name} ${currentImageIndex + 1}`}
                    className="modal-carousel-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x400?text=' + encodeURIComponent(selectedAttraction.name);
                    }}
                  />
                  {selectedAttraction.images.length > 1 && (
                    <>
                      <button className="carousel-btn carousel-btn-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
                        ‹
                      </button>
                      <button className="carousel-btn carousel-btn-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
                        ›
                      </button>
                      <div className="carousel-dots">
                        {selectedAttraction.images.map((_, index) => (
                          <button
                            key={index}
                            className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                            onClick={(e) => { e.stopPropagation(); goToImage(index); }}
                            aria-label={`Go to image ${index + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <img 
                  src={selectedAttraction.image} 
                  alt={selectedAttraction.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x400?text=' + encodeURIComponent(selectedAttraction.name);
                  }}
                />
              )}
            </div>
            <div className="modal-body">
              <div className="modal-category">{selectedAttraction.category}</div>
              <h2>{selectedAttraction.name}</h2>
              <p>{selectedAttraction.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attractions;

