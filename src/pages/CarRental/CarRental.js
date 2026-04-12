import { Navigate } from 'react-router-dom';

/** Car rental landing is the site home (`/`). Kept for backwards-compatible URLs. */
const CarRental = () => <Navigate to="/" replace />;

export default CarRental;
