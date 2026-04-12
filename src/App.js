import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import CarRental from './pages/CarRental/CarRental';
import Attractions from './pages/Attractions/Attractions';
import ContactUs from './pages/ContactUs/ContactUs';
import HotelFlights from './pages/HotelFlights/HotelFlights';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import './App.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/car-rental" element={<CarRental />} />
          <Route path="/attractions" element={<Attractions />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/hotel-flights" element={<HotelFlights />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

