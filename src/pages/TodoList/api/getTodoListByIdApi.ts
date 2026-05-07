import { doc, getDoc } from "firebase/firestore";

import { db } from "@/shared/config/firebase";

const TODO_LISTS_COLLECTION = "todoLists";

export type TodoListDetail = {
  id: string;
  title: string;
  userId: string;
};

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
  };
}
