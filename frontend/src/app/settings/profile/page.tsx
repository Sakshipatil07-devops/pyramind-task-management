"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { api } from "@/lib/api";
import type { User } from "@/lib/types";

export default function ProfilePage() {
  const { user, logout, refreshUser } = useAuth();
  const [fullName, setFullName] = useState("");
  const [title, setTitle] = useState("");
  const [username, setUsername] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing local form state from the loaded user, not a render loop
    setFullName(user.fullName);
    setTitle(user.title ?? "");
    setUsername(user.username);
  }, [user]);

  if (!user) return null;

  async function handleBlurSave() {
    setSaving(true);
    setSaved(false);
    try {
      await api.patch<User>("/auth/me", { fullName, title: title || null });
      await refreshUser();
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-8">
      <h1 className="text-2xl font-semibold text-foreground mb-6">Profile</h1>

      <div className="rounded-2xl border border-border divide-y divide-border">
        <Row label="Profile picture">
          <Avatar user={user} size="lg" />
        </Row>

        <Row label="Email">
          <span className="text-sm text-muted-strong">
            {user.email ?? "Not set (guest session)"}
          </span>
        </Row>

        <Row label="Full name">
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={handleBlurSave}
            className="w-56 h-9 px-3 rounded-lg bg-surface-hover border border-transparent focus:border-border focus:bg-background outline-none text-sm text-foreground text-right"
          />
        </Row>

        <Row label="Title" hint="Your job title or role">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleBlurSave}
            placeholder="Designer"
            className="w-56 h-9 px-3 rounded-lg bg-surface-hover border border-transparent focus:border-border focus:bg-background outline-none text-sm text-foreground text-right placeholder:text-muted"
          />
        </Row>

        <Row label="Username" hint="One word, like a nickname or first name">
          <input
            value={username}
            disabled
            className="w-56 h-9 px-3 rounded-lg bg-surface-hover border border-transparent outline-none text-sm text-muted text-right"
          />
        </Row>
      </div>

      {(saving || saved) && (
        <p className="text-xs text-muted mt-2">{saving ? "Saving…" : "Saved"}</p>
      )}

      <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">
        Workspace access
      </h2>
      <div className="rounded-2xl border border-border p-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">Remove yourself from the workspace</p>
        <Button variant="danger" size="sm" pill onClick={logout}>
          Leave Workspace
        </Button>
      </div>
    </div>
  );
}

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        {hint && <p className="text-xs text-muted mt-0.5">{hint}</p>}
      </div>
      {children}
    </div>
  );
}
