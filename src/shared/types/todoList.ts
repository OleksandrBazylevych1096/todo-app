import type { Timestamp } from "firebase/firestore";

export type CollaboratorRole = "admin" | "viewer";

export type TodoListCollaborator = {
  email: string;
  role: CollaboratorRole;
};

export type TodoList = {
  id: string;
  title: string;
  userId: string;
  ownerEmail: string;
  collaborators: Record<string, TodoListCollaborator>;
  collaboratorUids: string[];
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
};

export type TodoListDetail = Omit<TodoList, "createdAt" | "updatedAt">;
