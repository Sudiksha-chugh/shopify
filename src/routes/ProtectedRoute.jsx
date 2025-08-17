import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }){
  const { status, user } = useAuth();
  const loc = useLocation();
  if (status === "loading") return null;
  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />;
  return children;
}
