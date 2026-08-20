"use client";

import { useSidebar } from "@/lib/sidebar-context";
import { Button } from "@/components/ui/Button";

export default function ProjectsPage() {
  const { toggle } = useSidebar();

  return (
    <>
      <header className="flex items-center gap-3 px-4 sm:px-6 h-14 border-b border-border shrink-0">
        <button
          onClick={toggle}
          className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-surface-hover text-muted-strong cursor-pointer md:hidden"
        >
          <MenuIcon />
        </button>
        <h1 className="text-lg font-semibold text-foreground">Projects</h1>
        <Button size="sm" className="ml-auto" disabled title="Coming soon">
          + Add Project
        </Button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-2">
        <div className="h-12 w-12 rounded-xl bg-accent-soft flex items-center justify-center mb-1">
          <FolderIcon />
        </div>
        <p className="text-sm font-medium text-foreground">No projects yet</p>
        <p className="text-xs text-muted max-w-xs">
          Projects will let you group related tasks together. This assessment
          build focuses on the core Tasks workspace — see the README for scope
          notes.
        </p>
      </div>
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

function FolderIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 18 18" fill="none">
      <path
        d="M2 4.5A1.5 1.5 0 0 1 3.5 3h3.13a1.5 1.5 0 0 1 1.2.6l.8 1.07a1.5 1.5 0 0 0 1.2.6H14.5A1.5 1.5 0 0 1 16 6.77V13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 2 13z"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
