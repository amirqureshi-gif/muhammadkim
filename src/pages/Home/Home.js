import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import Fleet from '../../components/Fleet/Fleet';
import Services from '../../components/Services/Services';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../components/Testimonials/Testimonials';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import './Home.css';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#hero-rent-form') {
      const el = document.getElementById('hero-rent-form');
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="home">
      <ScrollReveal immediate>
        <Hero />
      </ScrollReveal>
      <Fleet />
      <ScrollReveal delay={80}>
        <Services />
      </ScrollReveal>
      <ScrollReveal delay={120}>
        <HowItWorks />
      </ScrollReveal>
      <ScrollReveal delay={160}>
        <WhyChooseUs />
      </ScrollReveal>
      <ScrollReveal delay={200}>
        <Testimonials />
      </ScrollReveal>
    </div>
  );
};

export default Home;

