export type TaskPriority = "Low" | "Medium" | "High";
export type TaskStatus = "To Do" | "Doing" | "Completed";

export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string | null;
  title: string | null;
  avatarColor: string;
  isGuest: boolean;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string | null;
  labels: string[];
  order: number;
  createdBy: User;
  members: User[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  dueDate?: string;
  labels?: string[];
  memberIds?: string[];
}

export type UpdateTaskInput = Partial<CreateTaskInput> & { order?: number };

export const TASK_STATUSES: TaskStatus[] = ["To Do", "Doing", "Completed"];
export const TASK_PRIORITIES: TaskPriority[] = ["Low", "Medium", "High"];
