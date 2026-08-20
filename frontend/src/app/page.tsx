"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function RootPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    router.replace(user ? "/tasks" : "/login");
  }, [loading, user, router]);

  return (
    <main className="flex-1 flex items-center justify-center bg-background">
      <div className="h-6 w-6 border-2 border-border border-t-foreground rounded-full animate-spin" />
    </main>
  );
}
