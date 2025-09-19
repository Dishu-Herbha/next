"use client";
import React, { useState } from "react";
// import Image from "next/image";
import PrimaryButton from "./PrimaryButton";

type NameMobileFormProps = {
  onSubmit: (mobileNumber: string) => void;
  loading?: boolean;
};

export default function MobileForm({ onSubmit, loading }: NameMobileFormProps) {
  const [mobileNumber, setMobileNumber] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleMobileChange = (value: string) =>
    /^\d{0,10}$/.test(value) && setMobileNumber(value);
  const isFormValid = mobileNumber.length === 10 && acceptedTerms;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(mobileNumber);
      }}
      className="flex flex-col items-center"
    >
      <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6 text-neutral-900">
        Enter your Mobile Number
      </h2>

      <div className="mb-5 max-w-[450px] w-full">
        <label className="block text-sm font-medium mb-2">
          Enter mobile number <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center border border-gray-400 rounded-sm px-3 py-2">
          {/* <Image
            width={26}
            height={26}
            src="/India.svg"
            alt="IN"
            className="w-5 h-4"
          /> */}
          <span role="img" aria-label="India flag">
            🇮🇳
          </span>
          <span className="mx-1">| +91</span>
          <input
            type="tel"
            value={mobileNumber}
            onChange={(e) => handleMobileChange(e.target.value)}
            placeholder="Enter your mobile number"
            className="flex-1 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center mb-5">
        <input
          type="checkbox"
          id="terms"
          checked={acceptedTerms}
          onChange={(e) => setAcceptedTerms(e.target.checked)}
          className="w-4 h-4"
        />
        <label htmlFor="terms" className="ml-2 text-sm">
          I have read the{" "}
          <a href="#" className="underline">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="#" className="underline">
            Terms & Conditions
          </a>
        </label>
      </div>

      <PrimaryButton type="submit" disabled={!isFormValid} loading={loading}>
        Continue
      </PrimaryButton>
    </form>
  );
}
