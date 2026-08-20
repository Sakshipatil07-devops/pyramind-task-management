"use client";

import { useEffect, useRef } from "react";

export function Popover({
  open,
  onClose,
  anchorClassName = "right-0",
  children,
}: {
  open: boolean;
  onClose: () => void;
  anchorClassName?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className={`absolute top-full mt-2 z-40 min-w-[220px] rounded-xl border border-border bg-surface shadow-xl py-1.5 animate-[popIn_0.12s_ease-out] ${anchorClassName}`}
    >
      {children}
      <style>{`@keyframes popIn { from { opacity: 0; transform: translateY(-4px) } to { opacity: 1; transform: translateY(0) } }`}</style>
    </div>
  );
}
