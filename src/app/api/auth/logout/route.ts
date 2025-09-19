import { NextResponse } from "next/server";
import { clearAuthToken } from "@/lib/config.server";

export async function POST() {
  try {
    await clearAuthToken();
    return NextResponse.json({
      success: true,
      message: "Logout successful",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
