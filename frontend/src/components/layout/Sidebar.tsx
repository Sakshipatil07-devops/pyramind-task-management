"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Avatar } from "@/components/ui/Avatar";
import { Popover } from "@/components/ui/Popover";
import { ACCENT_OPTIONS, useTheme } from "@/lib/theme-context";

const NAV_ITEMS = [
  { href: "/tasks", label: "Tasks", icon: GridIcon },
  { href: "/projects", label: "Projects", icon: FolderIcon },
];

export function Sidebar({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const { user, logout } = useAuth();
  const { theme, setTheme, accent, setAccent } = useTheme();
  const pathname = usePathname();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [submenu, setSubmenu] = useState<"theme" | "color" | null>(null);

  if (!user) return null;

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={`fixed md:static z-40 md:z-auto top-0 left-0 h-full md:h-screen w-64 shrink-0 bg-sidebar-bg border-r border-border flex flex-col transition-transform duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="relative px-3 pt-3">
          <button
            onClick={() => setSwitcherOpen((v) => !v)}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
          >
            <Avatar user={user} size="sm" />
            <span className="font-semibold text-sm text-foreground truncate">
              {user.fullName}
            </span>
            <ChevronIcon className="ml-auto text-muted shrink-0" />
          </button>
          <Popover
            open={switcherOpen}
            onClose={() => {
              setSwitcherOpen(false);
              setSubmenu(null);
            }}
            anchorClassName="left-3 right-3"
          >
            <div className="px-3 py-2.5 border-b border-border flex items-center gap-2.5">
              <Avatar user={user} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {user.fullName}
                </p>
                {user.email && (
                  <p className="text-xs text-muted truncate">{user.email}</p>
                )}
              </div>
            </div>

            <div className="py-1">
              <div className="relative">
                <button
                  onClick={() => setSubmenu(submenu === "theme" ? null : "theme")}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground hover:bg-surface-hover text-left cursor-pointer"
                >
                  <SunIcon />
                  <span className="flex-1">Change Theme</span>
                  <ChevronRightIcon className="text-muted" />
                </button>
                {submenu === "theme" && (
                  <div className="absolute left-full top-0 ml-1 min-w-[160px] rounded-xl border border-border bg-surface shadow-xl py-1.5 z-50">
                    <p className="px-3 py-1 text-[11px] font-medium text-muted uppercase tracking-wide">
                      Theme
                    </p>
                    {(["light", "dark"] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground hover:bg-surface-hover text-left cursor-pointer capitalize"
                      >
                        {t === "light" ? <SunIcon /> : <MoonIcon />}
                        <span className="flex-1">{t}</span>
                        {theme === t && <CheckIcon />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  onClick={() => setSubmenu(submenu === "color" ? null : "color")}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground hover:bg-surface-hover text-left cursor-pointer"
                >
                  <span
                    className="h-3.5 w-3.5 rounded-sm shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <span className="flex-1">Color Mode</span>
                  <ChevronRightIcon className="text-muted" />
                </button>
                {submenu === "color" && (
                  <div className="absolute left-full top-0 ml-1 min-w-[160px] rounded-xl border border-border bg-surface shadow-xl py-1.5 z-50">
                    <p className="px-3 py-1 text-[11px] font-medium text-muted uppercase tracking-wide">
                      Color Mode
                    </p>
                    {ACCENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setAccent(opt.value)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground hover:bg-surface-hover text-left cursor-pointer"
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-sm shrink-0"
                          style={{ backgroundColor: opt.value }}
                        />
                        <span className="flex-1">{opt.name}</span>
                        {accent === opt.value && <CheckIcon />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/settings/profile"
                className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground hover:bg-surface-hover"
                onClick={() => setSwitcherOpen(false)}
              >
                <GearIcon /> Settings
              </Link>
            </div>

            <div className="border-t border-border py-1">
              <button
                onClick={logout}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-danger hover:bg-surface-hover text-left cursor-pointer"
              >
                <LogoutIcon /> Log out
              </button>
            </div>
          </Popover>
        </div>

        <p className="px-5 mt-5 mb-1.5 text-xs font-medium text-muted uppercase tracking-wide">
          Workspace
        </p>
        <nav className="px-3 flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent-soft text-foreground"
                    : "text-muted-strong hover:bg-surface-hover hover:text-foreground"
                }`}
              >
                <Icon
                  className="shrink-0"
                  style={active ? { color: "var(--accent)" } : undefined}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto p-3 text-[11px] text-muted">
          {user.isGuest ? "Guest session" : user.email}
        </div>
      </aside>
    </>
  );
}

function GridIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <rect x="2" y="2" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="10" y="2" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="2" y="10" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="10" y="10" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function FolderIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <path
        d="M2 4.5A1.5 1.5 0 0 1 3.5 3h3.13a1.5 1.5 0 0 1 1.2.6l.8 1.07a1.5 1.5 0 0 0 1.2.6H14.5A1.5 1.5 0 0 1 16 6.77V13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 2 13z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...props}>
      <path
        d="M4 5.5 7 8.5 10 5.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="7.5" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M7.5 1.5v1.3M7.5 12.2v1.3M13.5 7.5h-1.3M2.8 7.5H1.5M11.6 3.4l-.9.9M4.3 10.6l-.9.9M11.6 11.6l-.9-.9M4.3 4.4l-.9-.9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path
        d="M12.5 9.3A5.3 5.3 0 0 1 5.7 2.5a5.3 5.3 0 1 0 6.8 6.8Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="7.5" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M7.5 1.7v1.3M7.5 12v1.3M13.3 7.5H12M3 7.5H1.7M11.5 3.5l-.9.9M4.4 10.6l-.9.9M11.5 11.5l-.9-.9M4.4 4.4l-.9-.9"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M2.5 7.5 5.5 10.5 11.5 3.5"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...props}>
      <path
        d="M5.5 4 8.5 7 5.5 10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path
        d="M6 13H3.5A1.5 1.5 0 0 1 2 11.5v-8A1.5 1.5 0 0 1 3.5 2H6M10 10.5 13 7.5 10 4.5M13 7.5H5.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
