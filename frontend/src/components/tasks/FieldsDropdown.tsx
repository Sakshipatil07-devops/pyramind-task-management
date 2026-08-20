"use client";

import { useState } from "react";
import { Popover } from "@/components/ui/Popover";
import { Button } from "@/components/ui/Button";

export interface VisibleFields {
  priority: boolean;
  members: boolean;
  dueDate: boolean;
}

const LABELS: Record<keyof VisibleFields, string> = {
  priority: "Priority",
  members: "Members",
  dueDate: "Due Date",
};

export function FieldsDropdown({
  value,
  onChange,
}: {
  value: VisibleFields;
  onChange: (next: VisibleFields) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <Button variant="outline" size="sm" className="shrink-0" onClick={() => setOpen((v) => !v)}>
        <FieldsIcon /> <span className="hidden sm:inline">Fields</span>
      </Button>
      <Popover open={open} onClose={() => setOpen(false)}>
        {(Object.keys(LABELS) as (keyof VisibleFields)[]).map((key) => (
          <label
            key={key}
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground hover:bg-surface-hover cursor-pointer"
          >
            <input
              type="checkbox"
              checked={value[key]}
              onChange={(e) => onChange({ ...value, [key]: e.target.checked })}
              className="accent-[var(--accent)]"
            />
            {LABELS[key]}
          </label>
        ))}
      </Popover>
    </div>
  );
}

function FieldsIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path
        d="M2 4.5h11M2 7.5h11M2 10.5h7"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
