import { NextRequest, NextResponse } from "next/server";
import { setAuthToken, setUserSession } from "@/lib/config.server";

export async function POST(request: NextRequest) {
  try {
    const { authToken, userCode, customerCode } = await request.json();

    if (!authToken || !userCode || !customerCode) {
      return NextResponse.json(
        {
          success: false,
          message: "Auth token, user code, and customer code are required",
        },
        { status: 400 }
      );
    }

    if (authToken.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: "Invalid auth token" },
        { status: 401 }
      );
    }

    await setAuthToken(authToken);
    await setUserSession(userCode, customerCode);

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: { userCode, customerCode },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
