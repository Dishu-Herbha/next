/**
 * Authentication configuration and utilities
 */

export const AUTH_CONFIG = {
  // Enable/disable authentication methods
  enableOtpAuth: true,
  enableTokenAuth: true, // Set to false when ready to remove token login

  // Default authentication method
  defaultAuthMethod: "mobile" as "mobile" | "token",

  // Feature flags
  showTokenAuthWarning: true, // Show warning that token auth is temporary
} as const;

/**
 * Check if a specific authentication method is enabled
 */
export function isAuthMethodEnabled(method: "mobile" | "token"): boolean {
  switch (method) {
    case "mobile":
      return AUTH_CONFIG.enableOtpAuth;
    case "token":
      return AUTH_CONFIG.enableTokenAuth;
    default:
      return false;
  }
}

/**
 * Get available authentication methods
 */
export function getAvailableAuthMethods(): Array<"mobile" | "token"> {
  const methods: Array<"mobile" | "token"> = [];

  if (AUTH_CONFIG.enableOtpAuth) {
    methods.push("mobile");
  }

  if (AUTH_CONFIG.enableTokenAuth) {
    methods.push("token");
  }

  return methods;
}

/**
 * Get the default authentication method
 */
export function getDefaultAuthMethod(): "mobile" | "token" {
  const availableMethods = getAvailableAuthMethods();

  // Return default if available, otherwise return the first available method
  if (availableMethods.includes(AUTH_CONFIG.defaultAuthMethod)) {
    return AUTH_CONFIG.defaultAuthMethod;
  }

  return availableMethods[0] || "mobile";
}
