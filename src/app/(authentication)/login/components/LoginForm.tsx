"use client";

import { useState } from "react";
import { useTokenLogin } from "@/hooks/useAuth";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    authToken: "",
    userCode: "",
    customerCode: "",
  });

  const [error, setError] = useState("");
  const tokenLoginMutation = useTokenLogin();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const result = await tokenLoginMutation.mutateAsync(formData);
      if (!result.success) {
        setError(result.message || "Login failed");
      }
      // Success navigation is handled by the hook
    } catch (error: any) {
      setError(error.message || "An unexpected error occurred");
    }
  };

  return (
    <div className="w-full space-y-6">
      <div>
        <h2 className="text-center text-2xl font-extrabold text-gray-900">
          Token Login (Bypass)
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Enter your authentication details for temporary access
        </p>
        <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-xs text-yellow-800 text-center">
            ⚠️ This is a temporary bypass method for development/testing
          </p>
        </div>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4">
          {/* Auth Token Field */}
          <div>
            <label
              htmlFor="authToken"
              className="block text-sm font-medium text-gray-700"
            >
              Auth Token
            </label>
            <input
              id="authToken"
              name="authToken"
              type="text"
              required
              value={formData.authToken}
              onChange={handleInputChange}
              className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Enter your auth token"
            />
          </div>

          {/* User Code Field */}
          <div>
            <label
              htmlFor="userCode"
              className="block text-sm font-medium text-gray-700"
            >
              User Code
            </label>
            <input
              id="userCode"
              name="userCode"
              type="text"
              required
              value={formData.userCode}
              onChange={handleInputChange}
              className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Enter your user code"
            />
          </div>

          {/* Customer Code Field */}
          <div>
            <label
              htmlFor="customerCode"
              className="block text-sm font-medium text-gray-700"
            >
              Customer Code
            </label>
            <input
              id="customerCode"
              name="customerCode"
              type="text"
              required
              value={formData.customerCode}
              onChange={handleInputChange}
              className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Enter your customer code"
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={tokenLoginMutation.isPending}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {tokenLoginMutation.isPending ? (
              <div className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Signing in...
              </div>
            ) : (
              "Sign in"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
