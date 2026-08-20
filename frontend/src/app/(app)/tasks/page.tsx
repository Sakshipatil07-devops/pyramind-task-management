"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Popover } from "@/components/ui/Popover";
import { useSidebar } from "@/lib/sidebar-context";
import { useTasks, useUsers } from "@/lib/use-tasks";
import { TASK_PRIORITIES, type Task, type TaskPriority, type TaskStatus } from "@/lib/types";
import { TaskListView } from "@/components/tasks/TaskListView";
import { TaskBoardView } from "@/components/tasks/TaskBoardView";
import { TaskModal } from "@/components/tasks/TaskModal";
import { FieldsDropdown, type VisibleFields } from "@/components/tasks/FieldsDropdown";

type ViewMode = "list" | "board";

export default function TasksPage() {
  const { toggle } = useSidebar();
  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks();
  const users = useUsers();

  const [view, setView] = useState<ViewMode>("list");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | null>(null);
  const [fields, setFields] = useState<VisibleFields>({
    priority: true,
    members: true,
    dueDate: true,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("To Do");

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (priorityFilter && t.priority !== priorityFilter) return false;
      if (search && !t.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [tasks, search, priorityFilter]);

  function openCreate(status: TaskStatus) {
    setEditingTask(null);
    setDefaultStatus(status);
    setModalOpen(true);
  }

  function openEdit(task: Task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  return (
    <>
      <header className="flex items-center gap-2 sm:gap-3 px-3 sm:px-6 h-14 border-b border-border shrink-0 overflow-x-auto scrollbar-thin">
        <button
          onClick={toggle}
          className="h-8 w-8 shrink-0 flex items-center justify-center rounded-lg hover:bg-surface-hover text-muted-strong cursor-pointer md:hidden"
        >
          <MenuIcon />
        </button>
        <button
          onClick={toggle}
          className="hidden md:flex h-8 w-8 shrink-0 items-center justify-center rounded-lg hover:bg-surface-hover text-muted-strong cursor-pointer"
        >
          <SidebarIcon />
        </button>

        <h1 className="text-lg font-semibold text-foreground mr-2 hidden sm:block shrink-0">
          Tasks
        </h1>

        <div className="flex items-center gap-1.5 rounded-lg border border-border p-0.5 ml-1 shrink-0">
          <button
            onClick={() => setView("list")}
            className={`px-2.5 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              view === "list" ? "bg-primary text-primary-foreground" : "text-muted-strong hover:bg-surface-hover"
            }`}
          >
            List
          </button>
          <button
            onClick={() => setView("board")}
            className={`px-2.5 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              view === "board" ? "bg-primary text-primary-foreground" : "text-muted-strong hover:bg-surface-hover"
            }`}
          >
            Board
          </button>
        </div>

        <div className="ml-auto flex items-center gap-2 shrink-0">
          {searchOpen ? (
            <div className="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border bg-background shrink-0">
              <SearchIcon />
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onBlur={() => !search && setSearchOpen(false)}
                placeholder="Search tasks…"
                className="outline-none text-sm bg-transparent w-28 sm:w-48"
              />
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setSearchOpen(true)}>
              <SearchIcon />
            </Button>
          )}

          <FieldsDropdown value={fields} onChange={setFields} />

          <div className="relative shrink-0">
            <Button variant="outline" size="sm" onClick={() => setFilterOpen((v) => !v)}>
              <FilterIcon />
            </Button>
            <Popover open={filterOpen} onClose={() => setFilterOpen(false)}>
              <p className="px-3 py-1.5 text-[11px] font-medium text-muted uppercase tracking-wide">
                Priority
              </p>
              <button
                onClick={() => {
                  setPriorityFilter(null);
                  setFilterOpen(false);
                }}
                className="w-full flex items-center px-3 py-2 text-sm hover:bg-surface-hover text-left cursor-pointer text-foreground"
              >
                Any priority
              </button>
              {TASK_PRIORITIES.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setPriorityFilter(p);
                    setFilterOpen(false);
                  }}
                  className={`w-full flex items-center px-3 py-2 text-sm hover:bg-surface-hover text-left cursor-pointer ${
                    priorityFilter === p ? "text-foreground font-medium" : "text-muted-strong"
                  }`}
                >
                  {p}
                </button>
              ))}
            </Popover>
          </div>

          <Button size="sm" className="shrink-0" onClick={() => openCreate("To Do")}>
            <span className="hidden sm:inline">+ Add Task</span>
            <span className="sm:hidden">+ Task</span>
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-thin flex flex-col">
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="h-6 w-6 border-2 border-border border-t-foreground rounded-full animate-spin" />
          </div>
        ) : error ? (
          <p className="text-sm text-danger text-center py-10">{error}</p>
        ) : view === "list" ? (
          <TaskListView
            tasks={filteredTasks}
            visibleFields={fields}
            onEdit={openEdit}
            onDelete={deleteTask}
            onCreateInStatus={openCreate}
          />
        ) : (
          <TaskBoardView
            tasks={filteredTasks}
            onEdit={openEdit}
            onStatusChange={(id, status) => updateTask(id, { status })}
            onCreateInStatus={openCreate}
          />
        )}
      </div>

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        users={users}
        task={editingTask}
        defaultStatus={defaultStatus}
        onSubmit={async (input) => {
          if (editingTask) {
            await updateTask(editingTask.id, input);
          } else {
            await createTask(input);
          }
        }}
        onDelete={editingTask ? () => deleteTask(editingTask.id) : undefined}
      />
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SidebarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2.5" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 2.5v13" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m13 13-2.5-2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 3.5h12M4.5 8h7M7 12.5h2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
