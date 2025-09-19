"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import clsx from "clsx";

interface SidebarItemProps {
  name: string;
  href: string;
  icon: string;
  onClick?: () => void;
  forceVariant?: "mobile" | "desktop";
  showLabelDesktop?: boolean;
}

export default function SidebarItem({
  name,
  href,
  icon,
  onClick,
  forceVariant,
  showLabelDesktop = true,
}: SidebarItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const isMobile = useMediaQuery("(max-width: 768px)");
  const variant = forceVariant ?? (isMobile ? "mobile" : "desktop");

  // Mobile-specific styling (commented out to match desktop view)
  // const padding = variant === "mobile" ? "px-3 py-6" : "h-12 px-3 py-4";
  // const textColor = isActive
  //   ? variant === "mobile"
  //     ? "text-neutral-gray-950"
  //     : "text-neutral-gray-900"
  //   : "text-neutral-gray-500";
  // const fontSize = variant === "mobile" ? "text-lg" : "text-sm";
  // const fontWeight = isActive ? "font-medium" : "font-normal";
  // const lineHeight = variant === "mobile" ? "leading-7" : "leading-tight";

  // Unified styling for both mobile and desktop (adjusted height/padding for mobile)
  const padding = variant === "mobile" ? "h-14 px-3 py-4" : "h-12 px-3 py-4";
  const textColor = isActive
    ? "text-neutral-gray-900"
    : "text-neutral-gray-500";
  const fontSize = "text-sm";
  const fontWeight = isActive ? "font-medium" : "font-normal";
  const lineHeight = "leading-tight";

  const iconSrc = isActive ? `/icons/${icon}-active.svg` : `/icons/${icon}.svg`;

  const showLabel = variant === "mobile" ? true : showLabelDesktop;
  const justify = showLabel ? "justify-start" : "justify-center";
  // const justify = "justify-start";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`w-full self-stretch rounded inline-flex ${justify} items-center gap-2.5 overflow-hidden ${padding} ${
        isActive ? "bg-white" : ""
      }`}
      title={name}
      aria-current={isActive ? "page" : undefined}
    >
      <div className="flex justify-start items-center gap-3">
        <div className="w-6 h-6 relative overflow-hidden">
          <Image
            src={iconSrc}
            alt={name}
            width={24}
            height={24}
            className={!isActive ? "invert opacity-60" : ""}
          />
        </div>

        {showLabel && (
          <div
            className={clsx(
              "justify-start font-fira whitespace-nowrap overflow-hidden",
              "transition-[max-width,opacity] duration-100 ease-in-out",
              textColor,
              fontSize,
              fontWeight,
              lineHeight,
              // Mobile-specific max-width (commented out to match desktop)
              // variant === "mobile"
              //   ? "max-w-[240px] opacity-100"
              //   : showLabelDesktop
              //   ? "max-w-[160px] opacity-100"
              //   : "max-w-0 opacity-0"

              // Mobile labels always visible, desktop respects showLabelDesktop prop
              variant === "mobile"
                ? "max-w-[160px] opacity-100"
                : showLabelDesktop
                ? "max-w-[160px] opacity-100"
                : "max-w-0 opacity-0"
            )}
          >
            {name}
          </div>
        )}
      </div>
    </Link>
  );
}
