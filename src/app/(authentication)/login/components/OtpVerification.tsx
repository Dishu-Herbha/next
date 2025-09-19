"use client";
import React from "react";
import PrimaryButton from "./PrimaryButton";

type OtpVerificationProps = {
  mobileNumber: string;
  otp: string[];
  onOtpChange: (value: string, idx: number) => void;
  onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void;
  onVerify: () => void;
  isComplete: boolean;
  timer: number;
  onResend: () => void;
  onChangeNumber: () => void;
  loading?: boolean;
};

export default function OtpVerification({
  mobileNumber,
  otp,
  onOtpChange,
  onPaste,
  onVerify,
  isComplete,
  timer,
  onResend,
  onChangeNumber,
  loading,
}: OtpVerificationProps) {
  const formatTimer = (sec: number) =>
    `${Math.floor(sec / 60)}:${(sec % 60).toString().padStart(2, "0")}`;

  return (
    <div className="w-full text-center">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">OTP Verification</h2>
      <p className="mb-2 whitespace-nowrap">
        Enter the 4-digit code sent to +91 {mobileNumber[0]}XXXX X
        {mobileNumber.slice(-4)}
      </p>
      <p className="mb-5">
        Wrong number?{" "}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onChangeNumber();
          }}
          className="text-blue-500 underline"
        >
          Change here
        </a>
      </p>

      <div className="flex gap-3 justify-center mb-5">
        {otp.map((digit, idx) => (
          <input
            key={idx}
            type="password"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => onOtpChange(e.target.value, idx)}
            onPaste={onPaste}
            id={`otp-${idx}`}
            className="text-center border border-gray-300 text-3xl font-bold rounded-sm w-10 h-14"
          />
        ))}
      </div>

      <div className="flex justify-center mb-5">
        <PrimaryButton
          onClick={onVerify}
          disabled={!isComplete}
          loading={loading}
        >
          Verify OTP
        </PrimaryButton>
      </div>

      <p className="mt-4">
        Didn’t receive OTP?
        {timer > 0 ? (
          <span className="ml-1 text-blue-500">
            Resend OTP ({formatTimer(timer)})
          </span>
        ) : (
          <a
            className="ml-1 text-blue-500 underline cursor-pointer"
            onClick={onResend}
          >
            Resend OTP
          </a>
        )}
      </p>
    </div>
  );
}
