"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import type { CreateTaskInput, Task, UpdateTaskInput } from "./types";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setError(null);
    try {
      const data = await api.get<Task[]>("/tasks");
      setTasks(data);
    } catch {
      setError("Couldn't load tasks. Is the API running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    refetch();
  }, [refetch]);

  const createTask = useCallback(async (input: CreateTaskInput) => {
    const task = await api.post<Task>("/tasks", input);
    setTasks((prev) => [...prev, task]);
    return task;
  }, []);

  const updateTask = useCallback(async (id: string, input: UpdateTaskInput) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...input } as Task : t)),
    );
    const task = await api.patch<Task>(`/tasks/${id}`, input);
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
    return task;
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    await api.delete(`/tasks/${id}`);
  }, []);

  return { tasks, loading, error, refetch, createTask, updateTask, deleteTask };
}

export function useUsers() {
  const [users, setUsers] = useState<
    Awaited<ReturnType<typeof api.get<import("./types").User[]>>>
  >([]);

  useEffect(() => {
    api.get<import("./types").User[]>("/users").then(setUsers).catch(() => {});
  }, []);

  return users;
}
