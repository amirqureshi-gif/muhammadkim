import { useEffect } from 'react';

const AGODA_URL = 'https://www.agoda.com/';

/** Opens Agoda (e.g. direct visit to /hotel-flights). Nav uses the same URL in the header/footer. */
const HotelFlights = () => {
  useEffect(() => {
    window.location.replace(AGODA_URL);
  }, []);
  return null;
};

export default HotelFlights;
