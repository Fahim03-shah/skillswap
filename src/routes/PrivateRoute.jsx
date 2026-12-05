import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "../components/Loader";

// Redirects to /login and remembers where the user wanted to go.
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader />;
  if (user) return children;

  return <Navigate to="/login" state={{ from: location.pathname }} replace />;
};

export default PrivateRoute;
