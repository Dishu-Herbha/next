import {
  RequestOtpRequest,
  ValidateOtpRequest,
  ValidateOtpResponse,
  LoginRequest,
  AuthCheckResponse,
} from "@/types/auth";

// Follow the exact same pattern as dashboardQueries - simple fetch to internal API routes
const API_BASE =
  process.env.NODE_ENV === "test"
    ? "http://localhost:3000/api/auth"
    : "/api/auth";

export const requestOtp = async (
  data: RequestOtpRequest
): Promise<{ success: boolean; message: string }> => {
  const res = await fetch(`${API_BASE}/request-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to request OTP");
  return res.json();
};

export const validateOtp = async (
  data: ValidateOtpRequest
): Promise<{
  success: boolean;
  message: string;
  data?: ValidateOtpResponse;
}> => {
  const res = await fetch(`${API_BASE}/validate-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to validate OTP");
  return res.json();
};

export const login = async (
  data: LoginRequest
): Promise<{
  success: boolean;
  message: string;
  user?: { userCode: string; customerCode: string };
}> => {
  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    let message = "Login failed";
    try {
      const errorData = await res.json();
      message = errorData.message || message;
    } catch {
      // Use default message if JSON parsing fails
    }
    throw new Error(message);
  }
  return res.json();
};

export const logout = async (): Promise<{
  success: boolean;
  message: string;
}> => {
  const res = await fetch(`${API_BASE}/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error("Logout failed");
  return res.json();
};

export const checkAuth = async (): Promise<AuthCheckResponse> => {
  const res = await fetch(`${API_BASE}/check`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error("Auth check failed");
  return res.json();
};
