/**
 * Enhanced API Client with support for multiple authentication methods
 *
 * Usage Examples:
 *
 * // Default API with Bearer auth
 * const data = await defaultApiFetch('/dashboard/data');
 *
 * // EOS API with Basic auth
 * const otpResult = await eosApiFetch('/onboarding/request-for-otp', {
 *   method: 'POST',
 *   body: { mobile_number: '1234567890' }
 * });
 *
 * // Custom configuration
 * const customData = await apiFetch('/endpoint', {
 *   baseUrl: 'https://custom.api.com',
 *   useBasicAuth: true,
 *   useBearerAuth: false,
 *   method: 'POST',
 *   body: { data: 'value' }
 * });
 */

import { parseApiError } from "@/utils/parseApiError";
import { env } from "../config.client";

import { getBasicAuthHeader } from "../basic-auth";
const { getRuntimeConfig } = await import("../config.server");

type RequestOptions = {
  baseUrl?: string;
  method?: string;
  headers?: Record<string, string>;
  body?: any;
  revalidate?: number;
  fallback?: any;
  retries?: number; // default: 3
  retryDelayMs?: number; // default: 300ms
  useBasicAuth?: boolean; // Enable Basic Auth for EOS APIs
  useBearerAuth?: boolean; // Enable Bearer token auth (default: true)
};

// Predefined base URLs for different services
export const API_BASES = {
  default: env.publicApiBase,
  customer: env.customerApiBase,
} as const;

// async function sleep(ms: number) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }`

export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const baseUrl = options.baseUrl || env.publicApiBase;
  const url = `${baseUrl}${endpoint}`;
  // Build headers dynamically
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    origin: "https://newuat.eos.onefin.app",
    ...(options.headers || {}),
  };

  // Add Bearer token auth (default behavior, can be disabled)
  const useBearerAuth = options.useBearerAuth !== false; // Default to true
  if (useBearerAuth) {
    // Only get auth token in server environment
    try {
      if (typeof window === "undefined") {
        // Server-side: use getRuntimeConfig

        const { authToken } = await getRuntimeConfig();
        if (authToken) {
          headers.Authorization = `Bearer ${authToken}`;
        }
      }
      // Client-side: auth token will be handled by cookies automatically for same-origin requests
    } catch (error) {
      // Ignore auth token errors for client-side requests
      console.warn("Could not get auth token:", error);
    }
  }

  // Add Basic Auth if requested (for EOS APIs)
  if (options.useBasicAuth) {
    const basicAuth = getBasicAuthHeader();
    if (basicAuth) {
      headers.Authorization = basicAuth;
    }
  }

  // const maxRetries = options.retries ?? 0;
  // const retryDelay = options.retryDelayMs ?? 300;

  // let attempt = 0;
  let lastError: Error;

  // while (attempt <= maxRetries) {
  try {
    const res = await fetch(url, {
      method: options.method || "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      ...(options.revalidate !== undefined
        ? { next: { revalidate: options.revalidate, tags: ["user-data"] } }
        : {}),
    });
    if (!res.ok) {
      let message = "Request failed";
      try {
        const json = await res.json();
        message = json?.message || message;
      } catch {
        try {
          const text = await res.text();
          message = text || message;
        } catch {}
      }

      throw new Error(JSON.stringify({ code: res.status, message, url }));
    }

    return await res.json();
  } catch (error: any) {
    let parsedMessage = "Network error";

    try {
      const parsed = JSON.parse(error.message);
      parsedMessage = parsed.message || parsedMessage;
    } catch {
      if (error instanceof Error) {
        parsedMessage = error.message;
      }
    }

    lastError = new Error(
      JSON.stringify({
        code: 500,
        message: parsedMessage,
        url,
      })
    );

    //   attempt++;
    //   if (attempt > maxRetries) break;

    //   const backoff = retryDelay * Math.pow(2, attempt - 1);

    //   await sleep(backoff);
    // }
  }

  if (options.fallback !== undefined) {
    const parsed = parseApiError(lastError, { fallbackUsed: true });
    console.warn("Using fallback data for", endpoint);
    console.warn("Fallback error (JSON):", JSON.stringify(parsed));
    return options.fallback;
  }

  throw parseApiError(lastError, { log: true });
}

/**
 * Convenience function for EOS API calls with Basic Auth
 */
export async function customerApiFetch<T = any>(
  endpoint: string,
  options: Omit<RequestOptions, "baseUrl" | "useBasicAuth"> = {}
): Promise<T> {
  return apiFetch<T>(endpoint, {
    ...options,
    baseUrl: API_BASES.customer,
    useBasicAuth: true,
    useBearerAuth: false, // EOS APIs typically don't use Bearer tokens for auth endpoints
  });
}

/**
 * Convenience function for default API calls with Bearer auth
 */
export async function defaultApiFetch<T = any>(
  endpoint: string,
  options: Omit<RequestOptions, "baseUrl"> = {}
): Promise<T> {
  return apiFetch<T>(endpoint, {
    ...options,
    baseUrl: API_BASES.default,
    useBearerAuth: true,
  });
}

/**
 * Convenience function for internal Next.js API routes (no auth needed)
 */
export async function internalApiFetch<T = any>(
  endpoint: string,
  options: Omit<
    RequestOptions,
    "baseUrl" | "useBearerAuth" | "useBasicAuth"
  > = {}
): Promise<T> {
  // For internal API routes, we need to handle test environment differently
  let baseUrl = "";

  if (process.env.NODE_ENV === "test") {
    baseUrl = "http://localhost:3000";
  } else if (typeof window === "undefined") {
    // Server-side: use full URL
    baseUrl = env.publicApiBase || "http://localhost:3000";
  }
  // Client-side: use relative URLs (empty baseUrl)

  return apiFetch<T>(endpoint, {
    ...options,
    baseUrl,
    useBearerAuth: false,
    useBasicAuth: false,
  });
}
