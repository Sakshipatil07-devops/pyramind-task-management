"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ThemeMode = "light" | "dark" | "system";

export interface AccentOption {
  name: string;
  value: string;
}

export const ACCENT_OPTIONS: AccentOption[] = [
  { name: "Amber", value: "#f59e0b" },
  { name: "Blue", value: "#6366f1" },
  { name: "Pink", value: "#ec4899" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Emerald", value: "#10b981" },
  { name: "Black", value: "#171717" },
];

export const DEFAULT_ACCENT = "#6366f1";
const THEME_KEY = "tm_theme";
const ACCENT_KEY = "tm_accent";

interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: ThemeMode) => void;
  accent: string;
  setAccent: (accent: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function applyTheme(theme: ThemeMode): "light" | "dark" {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = theme === "system" ? (systemDark ? "dark" : "light") : theme;
  document.documentElement.setAttribute("data-theme", resolved);
  return resolved;
}

function applyAccent(accent: string) {
  document.documentElement.style.setProperty("--accent", accent);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
  const [accent, setAccentState] = useState<string>(DEFAULT_ACCENT);

  useEffect(() => {
    const storedTheme = (localStorage.getItem(THEME_KEY) as ThemeMode | null) ?? "system";
    const storedAccent = localStorage.getItem(ACCENT_KEY) ?? DEFAULT_ACCENT;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage on mount, before paint
    setThemeState(storedTheme);
    setAccentState(storedAccent);
    setResolvedTheme(applyTheme(storedTheme));
    applyAccent(storedAccent);

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (storedTheme === "system") setResolvedTheme(applyTheme("system"));
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    localStorage.setItem(THEME_KEY, next);
    setThemeState(next);
    setResolvedTheme(applyTheme(next));
  }, []);

  const setAccent = useCallback((next: string) => {
    localStorage.setItem(ACCENT_KEY, next);
    setAccentState(next);
    applyAccent(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, accent, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
