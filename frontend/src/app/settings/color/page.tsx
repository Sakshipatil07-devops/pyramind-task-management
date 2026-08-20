"use client";

import { ACCENT_OPTIONS, useTheme } from "@/lib/theme-context";

export default function ColorSettingsPage() {
  const { accent, setAccent } = useTheme();

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-8">
      <h1 className="text-2xl font-semibold text-foreground mb-1">Color Mode</h1>
      <p className="text-sm text-muted mb-6">
        Pick an accent color used for highlights, active states, and links.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {ACCENT_OPTIONS.map((opt) => {
          const active = accent === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => setAccent(opt.value)}
              className={`flex items-center gap-3 rounded-2xl border p-4 transition-colors cursor-pointer ${
                active ? "border-[var(--accent)] ring-1 ring-[var(--accent)]" : "border-border hover:bg-surface-hover"
              }`}
            >
              <span
                className="h-8 w-8 rounded-lg shrink-0"
                style={{ backgroundColor: opt.value }}
              />
              <span className="text-sm font-medium text-foreground">{opt.name}</span>
              {active && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-auto">
                  <path
                    d="M3 8.5 6.5 12 13 4.5"
                    stroke="var(--accent)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
