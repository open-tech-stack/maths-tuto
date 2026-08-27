"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { clsx } from "clsx";
import { usePathname } from "next/navigation";
import ScrollActions from "@/components/dashboard/ScrollActions";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const pathname = usePathname();

  const isCoursPage = pathname === "/dashboard/cours";
  const isChapterPage =
    pathname?.includes("/dashboard/cours/") && pathname?.split("/").length > 4;

  return (
    <div className="flex h-screen bg-[#F8FAFC] dark:bg-[#0F172A] overflow-hidden">
      <div
        className={clsx(
          "flex h-full w-full transition-all duration-300 ease-in-out",
          isSidebarExpanded
            ? "lg:grid-cols-[16rem_1fr]"
            : "lg:grid-cols-[5rem_1fr]",
        )}
      >
        <div
          className={clsx(
            "fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out",
            isSidebarOpen ? "translate-x-0" : "-translate-x-full",
            "lg:static lg:translate-x-0 lg:z-auto lg:h-full",
          )}
        >
          <Sidebar onToggle={(expanded) => setIsSidebarExpanded(expanded)} />
        </div>

        {/* Overlay Mobile */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        <div className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out w-full">
          <Header
            toggleSidebarMobile={() => setIsSidebarOpen(!isSidebarOpen)}
          />

          <main
            className={clsx(
              "flex-1 overflow-y-auto bg-[#FFFDF5] dark:bg-slate-900 transition-colors relative",
              isCoursPage ? "p-0" : isChapterPage ? "p-0" : "p-6 md:p-8",
            )}
          >
            {children}
          </main>
        </div>
      </div>
      <ScrollActions />
    </div>
  );
}
