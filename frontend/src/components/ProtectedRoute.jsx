import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/authContext.js";

/** Sends logged-out users to /login and remembers where they wanted to go. */
export default function ProtectedRoute({ children }) {
  const { isLoggedIn, ready } = useAuth();
  const location = useLocation();
  if (!ready) return null;
  if (!isLoggedIn) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}
