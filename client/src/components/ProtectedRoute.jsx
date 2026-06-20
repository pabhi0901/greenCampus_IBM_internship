import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf } from 'lucide-react';

/**
 * ProtectedRoute - restricts access to authenticated users and specific roles
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-green-950/20 flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center pulse-glow mb-4 animate-bounce">
          <Leaf size={32} className="text-white" />
        </div>
        <p className="text-green-300 font-medium text-sm tracking-wider animate-pulse">
          Loading GreenCampus AI...
        </p>
      </div>
    );
  }

  // Not authenticated -> redirect to login page
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role authorized check
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
