/**
 * Application constants and configuration
 */

import { getDeviceModel, getDevicePlatform } from "@/utils/browser-detection";

// App Configuration
export const APP_CONFIG = {
  version: "1.0.0",
  name: "Customer Web Dashboard",
} as const;

// Dynamic Device Configuration for EOS API calls
export const getDeviceConfig = () => ({
  app_version: APP_CONFIG.version,
  device_platform: getDevicePlatform(),
  device_model: getDeviceModel(),
});

// Static Device Configuration (fallback for server-side)
export const DEFAULT_DEVICE_CONFIG = {
  app_version: APP_CONFIG.version,
  device_platform: "web",
  device_model: "browser",
} as const;

// Auth Configuration for EOS API calls
export const DEFAULT_AUTH_CONFIG = {
  whatsapp_enabled: false,
  customer_app_instance_id: "default",
} as const;
