// hooks/useOtpVerification.ts
import { useState, useEffect } from "react";

export const useOtpVerification = (autoSubmit?: () => void) => {
  const [otp, setOtp] = useState(Array(4).fill(""));
  const [timer, setTimer] = useState(60);

  // Countdown logic
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Auto-submit when OTP complete
  useEffect(() => {
    if (autoSubmit && otp.every((d) => d.trim() !== "")) {
      autoSubmit();
    }
  }, [otp, autoSubmit]);

  const handleChange = (val: string, idx: number) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[idx] = val;
    setOtp(newOtp);
    if (val && idx < otp.length - 1) {
      document.getElementById(`otp-${idx + 1}`)?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    const newOtp = [...otp];
    pasted.split("").forEach((d, i) => (newOtp[i] = d));
    setOtp(newOtp);
    document
      .getElementById(`otp-${Math.min(pasted.length, otp.length) - 1}`)
      ?.focus();
  };

  return {
    otp,
    setOtp,
    timer,
    setTimer,
    handleChange,
    handlePaste,
    isComplete: otp.every((d) => d.trim() !== ""),
  };
};
