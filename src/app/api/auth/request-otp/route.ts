import { NextRequest, NextResponse } from "next/server";
import { RequestOtpRequest } from "@/types/auth";
import { customerApiFetch } from "@/lib/api/client";

export async function POST(request: NextRequest) {
  try {
    const requestData: RequestOtpRequest = await request.json();

    if (!requestData.mobile_number) {
      return NextResponse.json(
        { success: false, message: "Mobile number is required" },
        { status: 400 }
      );
    }

    await customerApiFetch("/onboarding/request-for-otp", {
      method: "POST",
      body: {
        mobile_number: requestData.mobile_number,
        otp_autoread_string: requestData.otp_autoread_string || "",
        app_version: requestData.app_version || "1.0.0",
        device_platform: requestData.device_platform || "web",
        device_model: requestData.device_model || "browser",
      },
    });

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
