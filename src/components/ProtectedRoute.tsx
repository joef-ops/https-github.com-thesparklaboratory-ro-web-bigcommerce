import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthenticatedUser } from "@/services/Authentication";
import { FullScreenCircularProgress } from "./common/loader/FullScreenCircularProgress";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const authenticatedUser = useAuthenticatedUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (authenticatedUser === undefined) {
      // Still loading auth state
      return;
    }
    
    if (!authenticatedUser) {
      // Not authenticated, redirect to login
      navigate("/login", { replace: true });
    }
  }, [authenticatedUser, navigate]);

  // Still loading auth state
  if (authenticatedUser === undefined) {
    return <FullScreenCircularProgress />;
  }

  // Not authenticated
  if (!authenticatedUser) {
    return null; // Will redirect to login
  }

  // Authenticated, render children
  return <>{children}</>;
}
