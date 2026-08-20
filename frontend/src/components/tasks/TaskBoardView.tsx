"use client";

import { useState } from "react";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { MemberAvatars } from "./MemberAvatars";
import { TASK_STATUSES, type Task, type TaskStatus } from "@/lib/types";

function formatDate(d: string | null) {
  if (!d) return null;
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
  });
}

export function TaskBoardView({
  tasks,
  onEdit,
  onStatusChange,
  onCreateInStatus,
}: {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onCreateInStatus: (status: TaskStatus) => void;
}) {
  const [dragOverStatus, setDragOverStatus] = useState<TaskStatus | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  return (
    <div className="flex-1 overflow-x-auto scrollbar-thin px-4 sm:px-6 py-4">
      <div className="flex gap-4 min-w-max h-full">
        {TASK_STATUSES.map((status) => {
          const items = tasks.filter((t) => t.status === status);
          const isOver = dragOverStatus === status;
          return (
            <div
              key={status}
              className={`w-72 shrink-0 rounded-xl border transition-colors ${
                isOver ? "border-[var(--accent)] bg-accent-soft" : "border-border bg-surface-hover/40"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverStatus(status);
              }}
              onDragLeave={() => setDragOverStatus((s) => (s === status ? null : s))}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/task-id");
                if (id) onStatusChange(id, status);
                setDragOverStatus(null);
                setDraggingId(null);
              }}
            >
              <div className="flex items-center gap-2 px-3 py-2.5">
                <span className="text-sm font-semibold text-foreground">{status}</span>
                <span className="text-xs text-muted">{items.length}</span>
                <button
                  onClick={() => onCreateInStatus(status)}
                  className="ml-auto h-6 w-6 rounded-md hover:bg-surface flex items-center justify-center text-muted hover:text-foreground cursor-pointer"
                >
                  +
                </button>
              </div>

              <div className="flex flex-col gap-2 px-2 pb-2 min-h-[80px]">
                {items.map((task) => {
                  const due = formatDate(task.dueDate);
                  return (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/task-id", task.id);
                        setDraggingId(task.id);
                      }}
                      onDragEnd={() => setDraggingId(null)}
                      onClick={() => onEdit(task)}
                      className={`rounded-lg border border-border bg-surface p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-all ${
                        draggingId === task.id ? "opacity-40" : "opacity-100"
                      }`}
                    >
                      <p className="text-sm font-medium text-foreground mb-2">
                        {task.title}
                      </p>
                      <div className="flex items-center justify-between mb-2">
                        <PriorityBadge priority={task.priority} />
                        {due && (
                          <span className="text-[11px] px-1.5 py-0.5 rounded bg-accent-soft text-muted-strong">
                            {due}
                          </span>
                        )}
                      </div>
                      {task.labels.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {task.labels.map((l) => (
                            <span
                              key={l}
                              className="text-[10px] px-1.5 py-0.5 rounded border border-border text-muted-strong"
                            >
                              {l}
                            </span>
                          ))}
                        </div>
                      )}
                      <MemberAvatars members={task.members} />
                    </div>
                  );
                })}
                <button
                  onClick={() => onCreateInStatus(status)}
                  className="text-left text-xs text-muted hover:text-foreground px-2 py-1.5 cursor-pointer"
                >
                  + Add Task
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
