import type { TodoListCollaborator, CollaboratorRole } from "@/shared/types/todoList";

export function parseCollaborators(
  raw: Record<string, unknown>,
): Record<string, TodoListCollaborator> {
  const collaborators: Record<string, TodoListCollaborator> = {};

  for (const [uid, value] of Object.entries(raw)) {
    const entry = value as Record<string, unknown>;

    collaborators[uid] = {
      email: String(entry.email ?? ""),
      role: (entry.role === "admin" ? "admin" : "viewer") as CollaboratorRole,
    };
  }

  return collaborators;
}
