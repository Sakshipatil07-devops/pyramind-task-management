"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AuthGuard } from "@/components/layout/AuthGuard";

const NAV_ITEMS = [
  { href: "/settings/profile", label: "Profile", icon: ProfileIcon },
  { href: "/settings/theme", label: "Theme", icon: ThemeIcon },
  { href: "/settings/color", label: "Color", icon: ColorIcon },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-background">
        <aside className="w-64 shrink-0 border-r border-border h-full flex flex-col hidden sm:flex">
          <button
            onClick={() => router.push("/tasks")}
            className="flex items-center gap-2 px-5 h-14 text-sm font-medium text-muted-strong hover:text-foreground cursor-pointer"
          >
            <BackIcon /> Back to app
          </button>
          <div className="px-4">
            <div className="flex items-center gap-2 h-9 px-3 rounded-lg border border-border text-sm text-muted">
              <SearchIcon /> Search
            </div>
          </div>
          <nav className="px-3 mt-3 flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-accent-soft text-foreground"
                      : "text-muted-strong hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  <Icon style={active ? { color: "var(--accent)" } : undefined} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="sm:hidden flex items-center gap-4 px-4 h-12 border-b border-border shrink-0 fixed top-0 left-0 right-0 bg-background z-10 overflow-x-auto">
          <button
            onClick={() => router.push("/tasks")}
            className="flex items-center gap-1.5 text-sm font-medium text-muted-strong shrink-0"
          >
            <BackIcon /> Back
          </button>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm shrink-0 ${
                pathname === item.href ? "text-foreground font-medium" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <main className="flex-1 overflow-y-auto scrollbar-thin pt-12 sm:pt-0">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}

function BackIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M9 3 4 7.5 9 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="6.5" cy="6.5" r="4" stroke="currentColor" strokeWidth="1.3" />
      <path d="m12 12-2.2-2.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ProfileIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <circle cx="8" cy="5.3" r="2.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.7 13.5c1-2.7 3.2-3.8 5.3-3.8s4.3 1.1 5.3 3.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ThemeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <circle cx="8" cy="8" r="2.7" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 1.6v1.4M8 13v1.4M14.4 8H13M3 8H1.6M12.3 3.7l-1 1M4.7 11.3l-1 1M12.3 12.3l-1-1M4.7 4.7l-1-1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ColorIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" fill="currentColor" />
    </svg>
  );
}
