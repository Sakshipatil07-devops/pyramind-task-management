"use client";

import { useTheme } from "@/lib/theme-context";

const OPTIONS = [
  { value: "light" as const, label: "Light", desc: "Bright background, dark text" },
  { value: "dark" as const, label: "Dark", desc: "Dark background, light text" },
  { value: "system" as const, label: "System", desc: "Match your device setting" },
];

export default function ThemeSettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-8">
      <h1 className="text-2xl font-semibold text-foreground mb-1">Theme</h1>
      <p className="text-sm text-muted mb-6">
        Choose how Pyramid looks on this device. Your choice is saved and
        persists across page refreshes.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {OPTIONS.map((opt) => {
          const active = theme === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              className={`text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                active
                  ? "border-[var(--accent)] ring-1 ring-[var(--accent)]"
                  : "border-border hover:bg-surface-hover"
              }`}
            >
              <div
                className={`h-16 rounded-lg mb-3 border border-border ${
                  opt.value === "dark"
                    ? "bg-[#0b0b0d]"
                    : opt.value === "light"
                      ? "bg-white"
                      : "bg-gradient-to-br from-white to-[#0b0b0d]"
                }`}
              />
              <p className="text-sm font-medium text-foreground">{opt.label}</p>
              <p className="text-xs text-muted mt-0.5">{opt.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
