"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardNav } from "@/lib/dashboard-nav";

export function AppShell({ 
  children,
  title,
  description,
  actions
}: { 
  children: React.ReactNode;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();

  const getDefaultTitle = () => {
    if (pathname === "/dashboard") return "Overview";
    if (pathname === "/dashboard/repositories") return "Repositories";
    if (pathname === "/dashboard/settings") return "Settings";
    if (pathname?.startsWith("/chat/")) return "Codebase Chat";
    return "DevPilot Workspace";
  };

  const displayTitle = title || getDefaultTitle();

  return (
    <SidebarProvider>
      <DashboardNav />
      <SidebarInset className="flex flex-1 flex-col overflow-hidden bg-background">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border/60 px-4 bg-background/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="-ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-background shadow-xs hover:bg-accent hover:text-accent-foreground" />
            <div className="flex flex-col">
              <h1 className="text-base font-semibold leading-none text-foreground">{displayTitle}</h1>
              {description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{description}</p>
              )}
            </div>
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </header>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
