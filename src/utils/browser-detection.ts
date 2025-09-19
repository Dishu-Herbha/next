/**
 * Browser detection utility for device configuration
 */

export interface BrowserInfo {
  name: string;
  version: string;
  os: string;
  device: string;
  userAgent: string;
}

export function getBrowserInfo(): BrowserInfo {
  // Default values for server-side rendering
  if (typeof window === "undefined") {
    return {
      name: "Unknown",
      version: "0.0.0",
      os: "Unknown",
      device: "server",
      userAgent: "Server-Side-Rendering",
    };
  }

  const userAgent = navigator.userAgent;
  const browserInfo: BrowserInfo = {
    name: "Unknown",
    version: "0.0.0",
    os: "Unknown",
    device: "desktop",
    userAgent,
  };

  // Detect browser name and version
  if (userAgent.includes("Chrome") && !userAgent.includes("Edg")) {
    browserInfo.name = "Chrome";
    const match = userAgent.match(/Chrome\/(\d+\.\d+\.\d+\.\d+)/);
    browserInfo.version = match ? match[1] : "0.0.0";
  } else if (userAgent.includes("Firefox")) {
    browserInfo.name = "Firefox";
    const match = userAgent.match(/Firefox\/(\d+\.\d+)/);
    browserInfo.version = match ? match[1] : "0.0.0";
  } else if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) {
    browserInfo.name = "Safari";
    const match = userAgent.match(/Version\/(\d+\.\d+\.\d+)/);
    browserInfo.version = match ? match[1] : "0.0.0";
  } else if (userAgent.includes("Edg")) {
    browserInfo.name = "Edge";
    const match = userAgent.match(/Edg\/(\d+\.\d+\.\d+\.\d+)/);
    browserInfo.version = match ? match[1] : "0.0.0";
  } else if (userAgent.includes("Opera") || userAgent.includes("OPR")) {
    browserInfo.name = "Opera";
    const match = userAgent.match(/(?:Opera|OPR)\/(\d+\.\d+\.\d+\.\d+)/);
    browserInfo.version = match ? match[1] : "0.0.0";
  }

  // Detect operating system
  if (userAgent.includes("Windows NT")) {
    browserInfo.os = "Windows";
    const match = userAgent.match(/Windows NT (\d+\.\d+)/);
    if (match) {
      const version = match[1];
      switch (version) {
        case "10.0":
          browserInfo.os = "Windows 10/11";
          break;
        case "6.3":
          browserInfo.os = "Windows 8.1";
          break;
        case "6.2":
          browserInfo.os = "Windows 8";
          break;
        case "6.1":
          browserInfo.os = "Windows 7";
          break;
        default:
          browserInfo.os = `Windows NT ${version}`;
      }
    }
  } else if (userAgent.includes("Mac OS X")) {
    browserInfo.os = "macOS";
    const match = userAgent.match(/Mac OS X (\d+_\d+_\d+)/);
    if (match) {
      browserInfo.os = `macOS ${match[1].replace(/_/g, ".")}`;
    }
  } else if (userAgent.includes("Linux")) {
    browserInfo.os = "Linux";
  } else if (userAgent.includes("Android")) {
    browserInfo.os = "Android";
    const match = userAgent.match(/Android (\d+\.\d+)/);
    if (match) {
      browserInfo.os = `Android ${match[1]}`;
    }
  } else if (userAgent.includes("iPhone") || userAgent.includes("iPad")) {
    browserInfo.os = "iOS";
    const match = userAgent.match(/OS (\d+_\d+_?\d*)/);
    if (match) {
      browserInfo.os = `iOS ${match[1].replace(/_/g, ".")}`;
    }
  }

  // Detect device type
  if (userAgent.includes("Mobile") || userAgent.includes("Android")) {
    browserInfo.device = "mobile";
  } else if (userAgent.includes("Tablet") || userAgent.includes("iPad")) {
    browserInfo.device = "tablet";
  } else {
    browserInfo.device = "desktop";
  }

  return browserInfo;
}

/**
 * Get device model string for API calls
 */
export function getDeviceModel(): string {
  const browserInfo = getBrowserInfo();
  return `${browserInfo.name} ${browserInfo.version} (${browserInfo.os})`;
}

/**
 * Get device platform string for API calls
 */
export function getDevicePlatform(): string {
  const browserInfo = getBrowserInfo();
  return browserInfo.device === "mobile" ? "mobile-web" : "web";
}

/**
 * Check if the current environment is mobile
 */
export function isMobile(): boolean {
  const browserInfo = getBrowserInfo();
  return browserInfo.device === "mobile";
}

/**
 * Check if the current environment is tablet
 */
export function isTablet(): boolean {
  const browserInfo = getBrowserInfo();
  return browserInfo.device === "tablet";
}

/**
 * Check if the current environment is desktop
 */
export function isDesktop(): boolean {
  const browserInfo = getBrowserInfo();
  return browserInfo.device === "desktop";
}
