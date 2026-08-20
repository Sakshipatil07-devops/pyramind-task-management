"use client";

import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Popover } from "@/components/ui/Popover";
import type { User } from "@/lib/types";

export function MemberPicker({
  users,
  selectedIds,
  onChange,
  compact = false,
}: {
  users: User[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const selected = users.filter((u) => selectedIds.includes(u.id));

  function toggle(id: string) {
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((x) => x !== id)
        : [...selectedIds, id],
    );
  }

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={
          compact
            ? "h-6 w-6 rounded-full border border-dashed border-border flex items-center justify-center text-muted hover:text-foreground hover:border-foreground transition-colors cursor-pointer"
            : "flex items-center gap-2 px-3 h-9 rounded-lg border border-border hover:bg-surface-hover text-sm text-foreground cursor-pointer"
        }
      >
        {compact ? (
          "+"
        ) : (
          <>
            <div className="flex -space-x-1.5">
              {selected.slice(0, 3).map((u) => (
                <Avatar key={u.id} user={u} size="xs" ring />
              ))}
            </div>
            {selected.length === 0 ? "Assign members" : `${selected.length} assigned`}
          </>
        )}
      </button>
      <Popover open={open} onClose={() => setOpen(false)} anchorClassName="left-0">
        <div className="max-h-64 overflow-y-auto scrollbar-thin">
          {users.length === 0 && (
            <p className="px-3 py-2 text-xs text-muted">No members yet</p>
          )}
          {users.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => toggle(u.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-surface-hover text-left cursor-pointer"
            >
              <Avatar user={u} size="xs" />
              <span className="flex-1 truncate text-foreground">{u.fullName}</span>
              {selectedIds.includes(u.id) && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2.5 7.5 5.5 10.5 11.5 3.5"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      </Popover>
    </div>
  );
}
