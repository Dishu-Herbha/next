"use client";

import Image from "next/image";
import SidebarItem from "./sidebar/SidebarItem";
import clsx from "clsx";
import { useLogout } from "@/hooks/useAuth";
import { FocusEvent } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useUserStore } from "@/stores/userStore";
import { MoneySignUtil } from "@/utils/moneySignUtil";

export default function Sidebar({
  isOpen,
  onClose,
  desktopCollapsed = true,
  onDesktopCollapsedChange,
}: {
  isOpen: boolean;
  onClose: () => void;
  desktopCollapsed?: boolean; // NEW
  onDesktopCollapsedChange?: (v: boolean) => void; // NEW
}) {
  const logoutMutation = useLogout();
  const fullName = useUserStore((s) => s.fullName);
  const moneySign = useUserStore((s) => s.moneySign);
  const generation = useUserStore((s) => s.generation);
  const phase = useUserStore((s) => s.phase);

  const setCollapsed = (v: boolean) => onDesktopCollapsedChange?.(v);

  const handleEnter = () => setCollapsed(false);
  const handleLeave = () => setCollapsed(true);
  const handleFocus = () => setCollapsed(false);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const handleBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setCollapsed(true);
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      onClose();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const links = [
    { name: "Home", href: "/dashboard", icon: "home", onClick: onClose },
    {
      name: "Investments",
      href: "/dashboard/investments",
      icon: "investment",
      onClick: onClose,
    },
    {
      name: "Liabilities",
      href: "/dashboard/liabilities",
      icon: "liabilities", // Using insurance icon for now, can be changed
      onClick: onClose,
    },
    { name: "Tax", href: "/dashboard/tax", icon: "tax", onClick: onClose },
    {
      name: "Insurance",
      href: "/dashboard/insurance",
      icon: "insurance",
      onClick: onClose,
    },
    // {
    //   name: "Plan & Reports",
    //   href: "/dashboard/plan",
    //   icon: "plan-reports",
    //   onClick: onClose,
    // },

    // {
    //   name: "DocuLocker",
    //   href: "/dashboard/doculocker",
    //   icon: "doculocker",
    //   onClick: onClose,
    // },
    // {
    //   name: "Roadmap",
    //   href: "/dashboard/roadmap",
    //   icon: "roadmap",
    //   onClick: onClose,
    // },
    // {
    //   name: "Support",
    //   href: "/dashboard/support",
    //   icon: "support",
    //   onClick: onClose,
    // },
  ];
  if (isMobile) {
    links.push({
      name: "Logout",
      href: "",
      icon: "logout",
      onClick: handleLogout,
    });
  }

  return (
    <>
      <aside
        className={clsx(
          "bg-[#131313] w-full h-dvh md:h-screen flex flex-col justify-between px-5 py-5",
          "md:fixed md:top-0 md:left-0 md:translate-x-0 md:block",
          desktopCollapsed ? "md:w-24" : "md:w-64",

          // ✅ one transition covering width + transform, with 3s duration
          "transition-[width,transform] duration-[100ms] ease-in-out",

          // ✅ keep only the translate classes here (no transition-* here)
          isOpen
            ? "fixed top-0 left-0 z-50 translate-x-0"
            : "fixed top-0 left-0 z-50 -translate-x-full md:translate-x-0"
        )}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        <div className="flex flex-col h-full">
          {/* Mobile header (unchanged) */}
          <div className="flex justify-between items-center mb-6 md:hidden flex-shrink-0">
            <div className="flex items-center gap-5">
              <button
                onClick={onClose}
                className="text-xl text-white focus:outline-none"
              >
                <Image
                  src="/icons/close.svg"
                  alt="Close"
                  width={32}
                  height={32}
                />
              </button>
              <div className="flex items-center gap-3">
                <Image src="/logo/Logo.svg" alt="Logo" width={28} height={28} />
                {/* <span className="text-neutral-gray-white text-lg font-fira font-medium">
                  1 Finance
                </span> */}
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Image
                src="/icons/notification.svg"
                alt="bell"
                width={24}
                height={24}
              />
            </div>
          </div>

          {/* Desktop header */}
          <div className="hidden md:block px-2 pb-6 flex-shrink-0">
            <div
              className={clsx(
                "min-w-0 flex items-center transition-[justify-content] duration-100 ease-in-out",
                "justify-center"
              )}
            >
              <Image src="/logo/Logo.svg" alt="Logo" width={28} height={28} />
            </div>
          </div>

          {/* Mobile User Info */}
          {(fullName || moneySign) && (
            <div className="md:hidden pt-8 pb-6 flex-shrink-0">
              <div className="flex flex-col gap-2">
                {/* User Name and Money Sign Row */}
                <div className="w-80 h-6 flex items-center gap-3">
                  {fullName && (
                    <div className="text-white text-sm font-medium font-fira leading-tight">
                      {fullName}
                    </div>
                  )}
                  {moneySign && (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 relative">
                        <Image
                          src={MoneySignUtil(moneySign).sidebarImage}
                          alt={moneySign}
                          width={24}
                          height={24}
                        />
                      </div>

                      <div
                        className={clsx(
                          "text-xs font-medium font-fira leading-none",
                          MoneySignUtil(moneySign).sidebarTextColor
                        )}
                      >
                        {MoneySignUtil(moneySign).moneySign}
                      </div>
                    </div>
                  )}
                </div>

                {/* Generation and Building Phase Badges */}
                {(generation || phase) && (
                  <div className="flex items-center gap-2">
                    {generation && (
                      <div className="flex-1 px-3 py-2 rounded border border-yellow-300 flex justify-center items-center">
                        <div className="text-white text-xs font-medium font-fira leading-none whitespace-nowrap">
                          {generation}
                        </div>
                      </div>
                    )}
                    {phase && (
                      <div className="flex-1 px-3 py-2 rounded border border-blue-400 flex justify-center items-center">
                        <div className="text-white text-xs font-medium font-fira leading-none whitespace-nowrap">
                          {phase}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col overflow-y-auto h-[calc(100svh-100px)] safe-pb">
            <nav className="flex flex-col gap-3 flex-grow">
              {links.map((link) => (
                <SidebarItem
                  key={link.name}
                  name={link.name}
                  href={link.href}
                  icon={link.icon}
                  onClick={link.onClick}
                  showLabelDesktop={!desktopCollapsed} // only label visibility
                />
              ))}
            </nav>

            {/* Logout */}
            <div className="hidden md:flex flex-col gap-3 flex-shrink-0">
              <SidebarItem
                name="Logout"
                href=""
                icon="logout"
                onClick={handleLogout}
                showLabelDesktop={!desktopCollapsed}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay (unchanged) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 z-40 md:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
}
