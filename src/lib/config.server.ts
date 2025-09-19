import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
/**
 * Get dynamic runtime config like auth token from secure cookies
 */
export async function getRuntimeConfig() {
  const cookieStore = await cookies();
  const authToken = cookieStore.get("auth_token")?.value || null;
  const userCode = cookieStore.get("user_code")?.value || null;
  const customerCode = cookieStore.get("customer_code")?.value || null;

  return { authToken, userCode, customerCode };
}
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  sameSite: "lax" as const,
  // maxAge: 60, // 1 day
  // maxAge: 60, // 1 minute for testing
  maxAge: 60 * 60 * 24 * 1, // 1 day
};
export async function setAuthToken(token: string) {
  const cookieStore = await cookies();

  cookieStore.set("auth_token", token, cookieOptions);
}

export async function setUserSession(
  userCode: string,
  customerCode: string,
  additionalData?: any
) {
  const cookieStore = await cookies();

  cookieStore.set("user_code", userCode, cookieOptions);
  cookieStore.set("customer_code", customerCode, cookieOptions);

  // Store additional user data if provided
  if (additionalData) {
    if (additionalData.first_name) {
      cookieStore.set(
        "user_first_name",
        additionalData.first_name,
        cookieOptions
      );
    }
    if (additionalData.last_name) {
      cookieStore.set(
        "user_last_name",
        additionalData.last_name,
        cookieOptions
      );
    }
    if (additionalData.mobile_number) {
      cookieStore.set(
        "user_mobile",
        additionalData.mobile_number,
        cookieOptions
      );
    }
  }
}

export async function clearAuthToken() {
  const cookieStore = await cookies();

  // Clear all auth-related cookies by setting them to expire
  const authCookies = [
    "auth_token",
    "user_code",
    "customer_code",
    "user_first_name",
    "user_last_name",
    "user_mobile",
  ];

  authCookies.forEach((cookieName) => {
    cookieStore.set(cookieName, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax" as const,
      expires: new Date(0), // Set expiry to past date
    });
  });

  revalidateTag("user-data");
}
