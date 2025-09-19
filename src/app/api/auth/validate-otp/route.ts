import { NextRequest, NextResponse } from "next/server";
import {
  ValidateOtpRequest,
  ValidateOtpResponse,
  ApiResponse,
} from "@/types/auth";
import { setAuthToken, setUserSession } from "@/lib/config.server";
import { customerApiFetch } from "@/lib/api/client";

export async function POST(request: NextRequest) {
  try {
    const requestData: ValidateOtpRequest = await request.json();

    if (!requestData.mobile_number || !requestData.otp) {
      return NextResponse.json(
        { success: false, message: "Mobile number and OTP are required" },
        { status: 400 }
      );
    }

    const apiResponse: ApiResponse<ValidateOtpResponse> =
      await customerApiFetch("/onboarding/validate-otp", {
        method: "POST",
        body: {
          mobile_number: requestData.mobile_number,
          otp: requestData.otp,
          customer_app_instance_id:
            requestData.customer_app_instance_id || "default",
          app_version: requestData.app_version || "1.0.0",
          device_platform: requestData.device_platform || "web",
          device_model: requestData.device_model || "browser",
          notification_token: requestData.notification_token || "",
          whatsapp_enabled: requestData.whatsapp_enabled || false,
        },
      });

    if (apiResponse.data?.otp_valid) {
      await setAuthToken(apiResponse.data.access_token);
      await setUserSession(apiResponse.data.user_id, apiResponse.data.user_id, {
        first_name: apiResponse.data.first_name,
        last_name: apiResponse.data.last_name,
        mobile_number: apiResponse.data.mobile_number,
      });

      return NextResponse.json({
        success: true,
        message: "OTP validated successfully",
        data: apiResponse.data,
      });
    }

    return NextResponse.json(
      { success: false, message: "Invalid OTP" },
      { status: 400 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
