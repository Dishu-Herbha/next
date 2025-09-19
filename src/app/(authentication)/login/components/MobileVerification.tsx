"use client";
import React, { useState } from "react";
import { useOtpVerification } from "@/hooks/useOtpVerification";
import { useRequestOtp, useValidateOtp } from "@/hooks/useAuth";
import NameMobileForm from "./NameMobileForm";
import OtpVerification from "./OtpVerification";

type Props = {
  onVerified: () => void;
};

export default function MobileVerification({ onVerified }: Props) {
  const [mobileNumber, setMobileNumber] = useState("");
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [error, setError] = useState("");

  const {
    otp,
    setOtp,
    timer,
    setTimer,
    handleChange,
    handlePaste,
    isComplete,
  } = useOtpVerification();

  // Use proper hooks following dashboard pattern
  const requestOtpMutation = useRequestOtp();
  const validateOtpMutation = useValidateOtp();

  const sendOTP = async (number?: string) => {
    setError("");
    const phoneNumber = number || mobileNumber;

    try {
      const result = await requestOtpMutation.mutateAsync(phoneNumber);

      if (result.success) {
        setMobileNumber(phoneNumber);
        setShowOtpScreen(true);
        setTimer(60);
      } else {
        setError(result.message || "Failed to send OTP");
      }
    } catch (err: any) {
      setError(err.message || "Network error occurred");
    }
  };

  const validateOtpCode = async () => {
    if (!isComplete) return;

    setError("");

    try {
      const result = await validateOtpMutation.mutateAsync({
        mobileNumber,
        otp: otp.join(""),
      });

      if (result.success && result.data) {
        onVerified();
        // Navigation is handled by the hook
      } else {
        setError(result.message || "Invalid OTP");
      }
    } catch (err: any) {
      setError(err.message || "Network error occurred");
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm max-w-md">
          {error}
        </div>
      )}

      {!showOtpScreen ? (
        <NameMobileForm
          loading={requestOtpMutation.isPending}
          onSubmit={sendOTP}
        />
      ) : (
        <OtpVerification
          mobileNumber={mobileNumber}
          otp={otp}
          onOtpChange={handleChange}
          onPaste={handlePaste}
          onVerify={validateOtpCode}
          isComplete={isComplete}
          timer={timer}
          onResend={() => sendOTP()}
          onChangeNumber={() => {
            setShowOtpScreen(false);
            setOtp(Array(4).fill(""));
            setError("");
          }}
          loading={validateOtpMutation.isPending}
        />
      )}
    </div>
  );
}
