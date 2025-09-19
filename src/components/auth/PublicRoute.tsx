"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/userStore";
import { useAuthCheck } from "@/hooks/useAuth";

interface PublicRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function PublicRoute({
  children,
  redirectTo = "/dashboard",
}: PublicRouteProps) {
  const router = useRouter();
  const { isAuthenticated } = useUserStore();
  const { data: isAuth, isLoading } = useAuthCheck();

  useEffect(() => {
    if (!isLoading && isAuth) {
      router.push(redirectTo);
    }
  }, [isAuth, isLoading, router, redirectTo]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Only render children if not authenticated
  return !isAuthenticated && !isAuth ? <>{children}</> : null;
}
