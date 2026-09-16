import { AppShell } from "@/components/layout/app-shell";
import { RequiredAuth } from "@/components/providers/require-auth";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequiredAuth>
      <AppShell>
       {children}
      </AppShell>
    </RequiredAuth>
  );
}
