"use client";

import { useState } from "react";
import MobileVerification from "./components/MobileVerification";
import LoginForm from "./components/LoginForm";
import PublicRoute from "@/components/auth/PublicRoute";
import {
  getDefaultAuthMethod,
  getAvailableAuthMethods,
  isAuthMethodEnabled,
} from "@/config/auth-config";

export default function AuthenticationPage() {
  const [authMethod, setAuthMethod] = useState<"mobile" | "token">(
    getDefaultAuthMethod()
  );
  const availableMethods = getAvailableAuthMethods();

  return (
    <PublicRoute>
      <div className="min-h-dvh flex flex-col lg:flex-row">
        {/* Left Section - Just the image */}
        <div className="w-full lg:w-1/2 min-h-[40svh] lg:min-h-dvh">
          <img
            src="/images/login-background.svg"
            alt="Login Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Section - Login form with toggle */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center bg-gray-50 min-h-[60svh] lg:min-h-dvh p-8 gap-6">
          <h1 className="text-gray-900 text-2xl lg:text-3xl font-bold text-center font-fira">
            Welcome to Customer Dashboard
          </h1>

          {/* Auth Method Toggle - Only show if multiple methods are available */}
          {availableMethods.length > 1 && (
            <div className="flex bg-gray-200 rounded-lg p-1">
              {isAuthMethodEnabled("mobile") && (
                <button
                  onClick={() => setAuthMethod("mobile")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    authMethod === "mobile"
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Mobile OTP
                </button>
              )}
              {isAuthMethodEnabled("token") && (
                <button
                  onClick={() => setAuthMethod("token")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    authMethod === "token"
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Token Login (Bypass)
                </button>
              )}
            </div>
          )}

          {/* Login Forms */}
          {authMethod === "mobile" && isAuthMethodEnabled("mobile") ? (
            <MobileVerification onVerified={() => {}} />
          ) : authMethod === "token" && isAuthMethodEnabled("token") ? (
            <div className="w-full max-w-md">
              <LoginForm />
            </div>
          ) : (
            <div className="text-center text-gray-500">
              <p>No authentication methods available</p>
            </div>
          )}
        </div>
      </div>
    </PublicRoute>
  );
}
