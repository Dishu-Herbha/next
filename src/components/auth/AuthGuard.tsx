"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/userStore";
import { useAuthCheck } from "@/hooks/useAuth";

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function AuthGuard({ children, fallback }: AuthGuardProps) {
  const router = useRouter();
  const { isAuthenticated, logout } = useUserStore();
  const { data: isAuth, isLoading, error } = useAuthCheck();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (!isLoading && !error) {
      if (!isAuth) {
        // Clear client-side state when cookies are expired/invalid
        logout();
        setIsRedirecting(true);

        // Simple redirect to login
        router.push("/login");
      }
    }
  }, [isAuth, isLoading, error, router, logout]);

  // Show loading state while checking authentication or redirecting
  if (isLoading || isRedirecting) {
    return (
      fallback || (
        <div className="min-h-dvh flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">
              {isRedirecting
                ? "Redirecting to login..."
                : "Verifying authentication..."}
            </p>
          </div>
        </div>
      )
    );
  }

  // Show loading screen while redirecting to prevent blank screen
  if (!isAuth) {
    return (
      fallback || (
        <div className="min-h-dvh flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Redirecting to login...</p>
          </div>
        </div>
      )
    );
  }

  // Only render children if authenticated
  return isAuthenticated && isAuth ? <>{children}</> : null;
}
