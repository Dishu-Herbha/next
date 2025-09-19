"use client";

import { useUserStore } from "@/stores/userStore";

export default function UserStoreDebug() {
  const { userCode, customerCode, isAuthenticated } = useUserStore();

  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-4 rounded-lg text-xs max-w-xs">
      <h3 className="font-bold mb-2">UserStore Debug</h3>
      <div>
        <strong>Authenticated:</strong> {isAuthenticated ? "Yes" : "No"}
      </div>
      <div>
        <strong>User Code:</strong> {userCode || "null"}
      </div>
      <div>
        <strong>Customer Code:</strong> {customerCode || "null"}
      </div>
    </div>
  );
}
