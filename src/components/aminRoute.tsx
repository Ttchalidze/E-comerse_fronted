import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/auth";

export default function AdminRoute({ children }: { children: JSX.Element }) {
  const { token, role } = useAuth();
  const location = useLocation();
  if (!token)
    return <Navigate to="/login" state={{ from: location }} replace />;
  if (role !== "admin") return <Navigate to="/" replace />;
  return children;
}
