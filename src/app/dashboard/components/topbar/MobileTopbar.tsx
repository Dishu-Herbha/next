"use client";

import { HiOutlineMenu } from "react-icons/hi";
import Image from "next/image";
import LogoWithTitle from "./LogoWithTitle";

interface MobileTopbarProps {
  onToggleSidebar?: () => void;
}

export default function MobileTopbar({ onToggleSidebar }: MobileTopbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-5 bg-neutral-gray-black text-white shadow md:hidden">
      <div className="flex items-center  gap-5">
        <button onClick={onToggleSidebar}>
          <HiOutlineMenu size={24} />
        </button>

        <LogoWithTitle size="mobile"></LogoWithTitle>
      </div>

      <div className="flex items-center gap-6">
        {/* Notification Icon */}
        <Image
          src="/icons/notification.svg"
          alt="schedule booking"
          width={24}
          height={24}
        />
      </div>
    </header>
  );
}
