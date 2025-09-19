"use client";

import Image from "next/image";
import { MoneySign } from "./MoneySign";
import { useUserStore } from "@/stores/userStore";
import { WorkbookPage1 } from "@/models/workbook/model/page1";

type WebTopbarProps = {
  userData?: WorkbookPage1;
};

export default function WebTopbar({ userData }: WebTopbarProps) {
  const generation = useUserStore((s) => s.generation);
  const phase = useUserStore((s) => s.phase);

  if (!userData) {
    return (
      <header className="w-full px-9 py-4 bg-white shadow-sm flex justify-between items-center">
        <div className="text-gray-500">Loading...</div>
      </header>
    );
  }

  return (
    <header className="w-full px-9 py-4 bg-white shadow-sm flex justify-between items-center">
      {/* Left: User name + badge + generation/phase */}
      <div className="flex items-center gap-4">
        <span className="text-gray-950 text-lg font-medium font-fira leading-7">
          {userData.full_name}
        </span>

        <MoneySign moneySign={userData.money_sign} />

        {/* Generation and Phase Badges */}
        {(generation || phase) && (
          <div className="flex items-center gap-5 ml-4">
            {generation && (
              <div className="h-11 px-3 py-2 bg-yellow-50 rounded flex justify-center items-center whitespace-nowrap">
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight">
                  {userData.gen_profile}
                </div>
              </div>
            )}
            {phase && (
              <div className="h-11 px-3 py-2 bg-blue-50 rounded flex justify-center items-center whitespace-nowrap">
                <div className="text-gray-950 text-sm font-medium font-fira leading-tight">
                  {phase}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Notification icon */}
      <div className="flex items-center">
        <Image
          src="/icons/notification-black.svg"
          alt="Notifications"
          width={24}
          height={24}
        />
      </div>
    </header>
  );
}
