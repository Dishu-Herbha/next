/**
 * Generate Basic Auth header value
 * @param username - Basic auth username
 * @param password - Basic auth password
 * @returns Basic auth header value
 */
export function generateBasicAuth(username: string, password: string): string {
  const credentials = `${username}:${password}`;
  const encoded = Buffer.from(credentials, "utf-8").toString("base64");
  return `Basic ${encoded}`;
}

/**
 * Get Basic Auth credentials from environment variables
 * @returns Object with username and password, or null if not configured
 */
export function getBasicAuthCredentials(): {
  username: string;
  password: string;
} | null {
  const username = process.env.EOS_BASIC_AUTH_USERNAME;
  const password = process.env.EOS_BASIC_AUTH_PASSWORD;

  if (!username || !password) {
    console.warn(
      "Basic Auth credentials not configured in environment variables"
    );
    return null;
  }

  return { username, password };
}

/**
 * Get Basic Auth header if credentials are available
 * @returns Basic auth header value or null
 */
export function getBasicAuthHeader(): string | null {
  const credentials = getBasicAuthCredentials();
  if (!credentials) {
    return null;
  }

  return generateBasicAuth(credentials.username, credentials.password);
}
