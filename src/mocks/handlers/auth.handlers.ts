import { http, HttpResponse } from "msw";

export const authHandlers = [
  // Login endpoint
  http.post("http://localhost:3000/api/auth/login", async ({ request }) => {
    const body = (await request.json()) as any;

    if (body.authToken === "test-token") {
      return HttpResponse.json({
        success: true,
        message: "Login successful",
        user: {
          userCode: body.userCode,
          customerCode: body.customerCode,
        },
      });
    }

    return HttpResponse.json(
      {
        success: false,
        message: "Invalid credentials",
      },
      { status: 401 }
    );
  }),

  // Logout endpoint
  http.post("http://localhost:3000/api/auth/logout", () => {
    return HttpResponse.json({
      success: true,
      message: "Logout successful",
    });
  }),

  // Auth check endpoint
  http.get("http://localhost:3000/api/auth/check", () => {
    // For tests, we'll return authenticated by default
    return HttpResponse.json({
      isAuthenticated: true,
      message: "User is authenticated",
      user: {
        userCode: "user-123",
        customerCode: "customer-456",
      },
    });
  }),

  // Request OTP endpoint
  http.post(
    "http://localhost:3000/api/auth/request-otp",
    async ({ request }) => {
      const body = (await request.json()) as any;

      if (body.mobile_number) {
        return HttpResponse.json({
          success: true,
          message: "OTP sent successfully",
        });
      }

      return HttpResponse.json(
        {
          success: false,
          message: "Mobile number is required",
        },
        { status: 400 }
      );
    }
  ),

  // Validate OTP endpoint
  http.post(
    "http://localhost:3000/api/auth/validate-otp",
    async ({ request }) => {
      const body = (await request.json()) as any;

      if (body.mobile_number && body.otp === "1234") {
        return HttpResponse.json({
          success: true,
          message: "OTP validated successfully",
          data: {
            otp_valid: true,
            user_id: "user123",
            first_name: "John",
            last_name: "Doe",
            access_token: "token123",
            mobile_number: body.mobile_number,
          },
        });
      }

      return HttpResponse.json(
        {
          success: false,
          message: "Invalid OTP",
        },
        { status: 400 }
      );
    }
  ),
];
