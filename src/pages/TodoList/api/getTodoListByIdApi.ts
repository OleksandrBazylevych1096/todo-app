import { doc, getDoc } from "firebase/firestore";

import { db } from "@/shared/config/firebase";
import { TODO_LISTS_COLLECTION } from "@/shared/config/collections";
import { parseCollaborators } from "@/shared/lib/parseCollaborators";
import type { TodoList } from "@/shared/types/todoList";

export type TodoListDetail = Omit<TodoList, "createdAt" | "updatedAt">;


export async function getTodoListById(
  listId: string,
): Promise<TodoListDetail> {
  const snapshot = await getDoc(doc(db, TODO_LISTS_COLLECTION, listId));

  if (!snapshot.exists()) {
    throw new Error("Todo list not found.");
  }

  const data = snapshot.data();

  return {
    id: snapshot.id,
    title: String(data.title ?? ""),
    userId: String(data.userId ?? ""),
    ownerEmail: String(data.ownerEmail ?? ""),
    collaborators: parseCollaborators(data.collaborators ?? {}),
    collaboratorUids: Array.isArray(data.collaboratorUids)
      ? data.collaboratorUids.map(String)
      : [],
  };
}
