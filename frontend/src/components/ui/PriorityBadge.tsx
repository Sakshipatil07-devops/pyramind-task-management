import type { TaskPriority } from "@/lib/types";

const CONFIG: Record<TaskPriority, { color: string; label: string }> = {
  High: { color: "#e5484d", label: "High" },
  Medium: { color: "#f79009", label: "Medium" },
  Low: { color: "#8a8a93", label: "Low" },
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const { color, label } = CONFIG[priority];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium"
      style={{ color }}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
        <path
          d="M1 8.5 L4 2.5 L6 6 L9 1.5"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </span>
  );
}
