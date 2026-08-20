"use client";

import { AuthGuard } from "@/components/layout/AuthGuard";
import { Sidebar } from "@/components/layout/Sidebar";
import { SidebarProvider, useSidebar } from "@/lib/sidebar-context";

function Shell({ children }: { children: React.ReactNode }) {
  const { mobileOpen, close } = useSidebar();
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={close} />
      <div className="flex-1 min-w-0 flex flex-col">{children}</div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <SidebarProvider>
        <Shell>{children}</Shell>
      </SidebarProvider>
    </AuthGuard>
  );
}
