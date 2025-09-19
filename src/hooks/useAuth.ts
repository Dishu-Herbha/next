import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/userStore";
import * as authQueries from "@/queries/authQueries";
import { getDeviceConfig, DEFAULT_AUTH_CONFIG } from "@/lib/constants";
import {
  LoginCredentials,
  RequestOtpRequest,
  ValidateOtpRequest,
  // ValidateOtpResponse,
} from "@/types/auth";

// Request OTP Hook
export const useRequestOtp = () => {
  return useMutation({
    mutationFn: async (mobileNumber: string) => {
      const deviceConfig = getDeviceConfig();

      const requestData: RequestOtpRequest = {
        mobile_number: mobileNumber,
        ...deviceConfig,
      };

      return authQueries.requestOtp(requestData);
    },
    onError: (error: any) => {
      console.error("Request OTP error:", error);
    },
  });
};

// Validate OTP Hook
export const useValidateOtp = () => {
  const router = useRouter();
  const { setUserSession, setAuthenticated } = useUserStore();

  return useMutation({
    mutationFn: async ({
      mobileNumber,
      otp,
    }: {
      mobileNumber: string;
      otp: string;
    }) => {
      const deviceConfig = getDeviceConfig();

      const requestData: ValidateOtpRequest = {
        mobile_number: mobileNumber,
        otp: otp,
        ...deviceConfig,
        ...DEFAULT_AUTH_CONFIG,
      };

      return authQueries.validateOtp(requestData);
    },
    onSuccess: (result) => {
      if (result.success && result.data) {
        // Update user store with the validated user data
        setUserSession(result.data.user_id, result.data.user_id);
        setAuthenticated(true);

        // Navigate to dashboard
        router.push("/dashboard");
      }
    },
    onError: (error: any) => {
      console.error("Validate OTP error:", error);
    },
  });
};

// Token Login Hook
export const useTokenLogin = () => {
  const router = useRouter();
  const { setUserSession, setAuthenticated } = useUserStore();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      return authQueries.login(credentials);
    },
    onSuccess: (result, credentials) => {
      if (result.success) {
        // Update user store
        setUserSession(credentials.userCode, credentials.customerCode);
        setAuthenticated(true);

        // Navigate to dashboard
        router.push("/dashboard");
      }
    },
    onError: (error: any) => {
      console.error("Login error:", error);
    },
  });
};

// Logout Hook
export const useLogout = () => {
  const router = useRouter();
  const { logout: logoutStore } = useUserStore();

  return useMutation({
    mutationFn: async () => {
      return authQueries.logout();
    },
    onSettled: () => {
      // Always clear local state regardless of API success/failure
      logoutStore();
      router.push("/login");
    },
    onError: (error: any) => {
      console.error("Logout error:", error);
    },
  });
};

// Auth Check Hook
export const useAuthCheck = () => {
  const { setAuthenticated, setUserSession } = useUserStore();

  return useQuery({
    queryKey: ["authCheck"],
    queryFn: async () => {
      const result = await authQueries.checkAuth();

      if (result.isAuthenticated) {
        if (result.user) {
          setUserSession(result.user.userCode, result.user.customerCode);
        } else {
        }
        setAuthenticated(true);
        return true;
      }

      return false;
    },
    retry: false,
    refetchOnWindowFocus: false,
  });
};
