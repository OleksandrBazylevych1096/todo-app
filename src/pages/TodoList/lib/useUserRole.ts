import { useAuth } from "@/shared/lib/auth/useAuth";
import type { TodoListDetail } from "@/pages/TodoList/api/getTodoListByIdApi";

export type UserRole = "owner" | "admin" | "viewer" | null;

export function useUserRole(todoList: TodoListDetail | undefined): UserRole {
  const { user } = useAuth();

  if (!user || !todoList) return null;

  if (todoList.userId === user.uid) return "owner";

  const collaborator = todoList.collaborators?.[user.uid];

  if (!collaborator) return null;

  return collaborator.role;
}
