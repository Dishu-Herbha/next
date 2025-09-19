"use client";

import Image from "next/image";

interface LogoWithTitleProps {
  size?: "desktop" | "mobile";
}

export default function LogoWithTitle({
  size = "desktop",
}: LogoWithTitleProps) {
  const isMobile = size === "mobile";

  return (
    <div className={`inline-flex items-center ${isMobile ? "gap-3" : "gap-5"}`}>
      <Image
        src="/logo/Logo.svg"
        alt="1 Finance Logo"
        width={isMobile ? 24 : 36}
        height={isMobile ? 28 : 40}
        priority
      />
      <div
        className={`text-neutral-gray-white ${
          isMobile ? "text-lg" : "text-2xl"
        } font-medium font-fira leading-7`}
      >
        1 Finance
      </div>
    </div>
  );
}
