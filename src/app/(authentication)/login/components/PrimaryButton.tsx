"use client";
import React from "react";

type PrimaryButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit";
};

export default function PrimaryButton({
  children,
  onClick,
  disabled,
  loading,
  type = "button",
}: PrimaryButtonProps) {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled || loading}
      className={`relative flex items-center px-6 py-2 rounded-sm text-white font-medium 
        before:content-[''] before:absolute before:inset-0 before:rounded-sm before:border before:-z-10 before:translate-y-[3px] before:translate-x-[3px]
        ${
          !disabled
            ? "bg-gray-500 hover:bg-gray-600 hover:before:border-gray-600 cursor-pointer before:border-gray-500"
            : "bg-gray-300 cursor-not-allowed before:border-gray-300"
        }`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
