"use client";

import { useState } from "react";
import clsx from "clsx";
import Sidebar from "./components/Sidebar";
import MobileTopbar from "./components/topbar/MobileTopbar";
import WebTopbar from "./components/topbar/WebTopbar";
import AuthGuard from "@/components/auth/AuthGuard";
import { WithQuery } from "@/utils/withQuery";
import { useUserStore } from "@/stores/userStore";
import { useDashboardLayout } from "@/hooks/useDashboardLayout";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // 👇 desktop collapsed by default
  const [desktopCollapsed, setDesktopCollapsed] = useState(true);

  // Get user data for MoneySignMobileComponent
  const customerCode = useUserStore((s) => s.customerCode);
  const queries = useDashboardLayout({
    customerCode: customerCode || "",
  });
  return (
    <AuthGuard>
      <div className="flex min-h-dvh">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          desktopCollapsed={desktopCollapsed}
          onDesktopCollapsedChange={setDesktopCollapsed}
        />

        <div
          className={clsx(
            "transition-[margin-left] duration-100 ease-in-out",
            "flex flex-col flex-1 overflow-hidden",
            desktopCollapsed ? "md:ml-24" : "md:ml-64"
          )}
        >
          <div className="hidden md:block">
            <WithQuery query={queries.workbookPage1}>
              {(p1) => <WebTopbar userData={p1} />}
            </WithQuery>
          </div>
          <div className="block md:hidden">
            <MobileTopbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />
          </div>

          {/* Fixed MoneySignMobileComponent below mobile topbar */}
          <main className="flex-1 overflow-y-auto bg-gray-100 p-4 pt-[80px] md:pt-4 pb-8 safe-pb">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
