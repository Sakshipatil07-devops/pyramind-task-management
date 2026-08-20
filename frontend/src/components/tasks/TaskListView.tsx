"use client";

import { useState } from "react";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { MemberAvatars } from "./MemberAvatars";
import { TASK_STATUSES, type Task, type TaskStatus } from "@/lib/types";
import type { VisibleFields } from "./FieldsDropdown";

function formatDate(d: string | null) {
  if (!d) return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function TaskListView({
  tasks,
  visibleFields,
  onEdit,
  onDelete,
  onCreateInStatus,
}: {
  tasks: Task[];
  visibleFields: VisibleFields;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onCreateInStatus: (status: TaskStatus) => void;
}) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-6 px-4 sm:px-6 py-4">
      {TASK_STATUSES.map((status) => {
        const items = tasks.filter((t) => t.status === status);
        const isCollapsed = collapsed[status];
        return (
          <section key={status}>
            <button
              onClick={() =>
                setCollapsed((c) => ({ ...c, [status]: !c[status] }))
              }
              className="flex items-center gap-1.5 mb-2 text-sm font-semibold text-foreground cursor-pointer"
            >
              <ChevronDown collapsed={!!isCollapsed} />
              {status}
              <span className="text-muted font-normal">{items.length}</span>
            </button>

            {!isCollapsed && (
              <div className="rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto scrollbar-thin">
                  <table className="w-full text-sm min-w-[640px]">
                    <thead>
                      <tr className="bg-surface-hover text-left text-xs text-muted-strong">
                        <th className="font-medium px-4 py-2.5">Task</th>
                        {visibleFields.priority && (
                          <th className="font-medium px-4 py-2.5 w-28">Priority</th>
                        )}
                        {visibleFields.members && (
                          <th className="font-medium px-4 py-2.5 w-28">Members</th>
                        )}
                        {visibleFields.dueDate && (
                          <th className="font-medium px-4 py-2.5 w-32">Due Date</th>
                        )}
                        <th className="font-medium px-4 py-2.5 w-20 text-right">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((task) => (
                        <tr
                          key={task.id}
                          className="border-t border-border hover:bg-surface-hover cursor-pointer group"
                          onClick={() => onEdit(task)}
                        >
                          <td className="px-4 py-2.5 text-foreground">{task.title}</td>
                          {visibleFields.priority && (
                            <td className="px-4 py-2.5">
                              <PriorityBadge priority={task.priority} />
                            </td>
                          )}
                          {visibleFields.members && (
                            <td className="px-4 py-2.5">
                              <MemberAvatars members={task.members} />
                            </td>
                          )}
                          {visibleFields.dueDate && (
                            <td className="px-4 py-2.5 text-muted-strong">
                              {formatDate(task.dueDate)}
                            </td>
                          )}
                          <td className="px-4 py-2.5 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onDelete(task.id);
                              }}
                              className="opacity-0 group-hover:opacity-100 text-muted hover:text-danger transition-opacity px-1 cursor-pointer"
                            >
                              ⋯
                            </button>
                          </td>
                        </tr>
                      ))}
                      <tr
                        className="border-t border-border hover:bg-surface-hover cursor-pointer text-muted"
                        onClick={() => onCreateInStatus(status)}
                      >
                        <td className="px-4 py-2.5" colSpan={5}>
                          + Add Task
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

function ChevronDown({ collapsed }: { collapsed: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={`transition-transform ${collapsed ? "-rotate-90" : ""}`}
    >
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
