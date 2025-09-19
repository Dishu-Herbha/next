export const env = {
  publicApiBase: process.env.NEXT_PUBLIC_API_BASE!,
  customerApiBase: process.env.NEXT_PUBLIC_API_BASE_CUSTOMER!,
  taxationApiBase: process.env.NEXT_PUBLIC_API_BASE_TAXATION!,
  envName: process.env.NEXT_PUBLIC_ENV || "development",
  apiCacheTimeInSeconds: process.env.API_CACHE_TIME_IN_SECONDS || "0",

  enableAnalytics: process.env.ENABLE_ANALYTICS === "true",
};
export const apiCacheTimeInSecondsNumber = parseInt(env.apiCacheTimeInSeconds);
export async function getRuntimeConfig() {
  const authToken =
    document.cookie
      .split("; ")
      .find((row) => row.startsWith("auth_token="))
      ?.split("=")[1] || null;

  return { authToken };
}
