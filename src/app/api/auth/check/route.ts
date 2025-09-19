import { NextResponse } from "next/server";
import { getRuntimeConfig } from "@/lib/config.server";

export async function GET() {
  try {
    const { authToken, userCode, customerCode } = await getRuntimeConfig();

    if (!authToken) {
      return NextResponse.json({
        isAuthenticated: false,
        message: "No auth token found",
      });
    }

    return NextResponse.json({
      isAuthenticated: true,
      message: "User is authenticated",
      user: userCode && customerCode ? { userCode, customerCode } : null,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        isAuthenticated: false,
        message: error.message || "Internal server error",
      },
      { status: 500 }
    );
  }
}
