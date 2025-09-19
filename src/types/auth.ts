// Request OTP types
export interface RequestOtpRequest {
  mobile_number: string;
  otp_autoread_string?: string;
  app_version: string;
  device_platform: string;
  device_model: string;
}

// Validate OTP types
export interface ValidateOtpRequest {
  mobile_number: string;
  otp: string;
  customer_app_instance_id?: string;
  app_version: string;
  device_platform: string;
  device_model: string;
  notification_token?: string;
  whatsapp_enabled?: boolean;
}

export interface CouponCodeInfo {
  // Add coupon code info fields as needed
  [key: string]: any;
}

export interface ValidateOtpResponse {
  otp_valid: boolean;
  temp_code: string;
  customer_found: boolean;
  access_token: string;
  is_email_linked: boolean;
  user_id: string;
  first_name: string;
  last_name: string;
  pan_name: string;
  mobile_number: string;
  email: string;
  whatsapp_enabled: boolean;
  is_coupon_code_used: boolean;
  flow: string;
  canUpdateEmail: boolean;
  canUpdateMobile: boolean;
  emailRemainingDays: number;
  mobileRemainingDays: number;
  is_group_code_enabled: boolean;
  coupon_code_info: CouponCodeInfo | null;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status?: number;
}

// Login types (for token bypass method)
export interface LoginRequest {
  authToken: string;
  userCode: string;
  customerCode: string;
}

// Auth check response
export interface AuthCheckResponse {
  isAuthenticated: boolean;
  message: string;
  user?: {
    userCode: string;
    customerCode: string;
  };
}

// Login credentials (for token bypass method)
export interface LoginCredentials {
  authToken: string;
  userCode: string;
  customerCode: string;
}

// Common auth response types
export interface AuthSuccessResponse {
  success: boolean;
  message: string;
}

export interface LoginResponse extends AuthSuccessResponse {
  user?: {
    userCode: string;
    customerCode: string;
  };
}

export interface OtpValidationApiResponse extends AuthSuccessResponse {
  data?: ValidateOtpResponse;
}
