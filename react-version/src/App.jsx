// Add import at top
import Loading from './components/Loading';

// Then update the route components:
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loading />;
  }

  return isAuthenticated ? children : <Navigate to="/auth/login" state={{ from: location }} replace />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <Loading />;
  }

  // If user is already authenticated and trying to access auth pages, redirect to dashboard
  const currentPath = window.location.pathname;
  if (isAuthenticated && (currentPath === '/auth/login' || currentPath === '/auth/signup')) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};