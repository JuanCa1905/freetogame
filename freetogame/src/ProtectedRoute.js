import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token } = useContext(AuthContext);

  if (!token) {
    // Si no hay token, lo mandamos al login
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;