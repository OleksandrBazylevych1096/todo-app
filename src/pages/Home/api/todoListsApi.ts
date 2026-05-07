import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from "firebase/firestore";

import { db } from "@/shared/config/firebase";

const TODO_LISTS_COLLECTION = "todoLists";

export type TodoList = {
  id: string;
  title: string;
  userId: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
};

type CreateTodoListPayload = {
  title: string;
  userId: string;
};

type UpdateTodoListTitlePayload = {
  id: string;
  title: string;
  userId: string;
};

const todoListsCollection = collection(db, TODO_LISTS_COLLECTION);

export async function createTodoList({ title, userId }: CreateTodoListPayload) {
  const snapshot = await getDocs(
    query(todoListsCollection, where("userId", "==", userId)),
  );

  const existingTitles = new Set(
    snapshot.docs.map((d) => String(d.data().title ?? "")),
  );

  const uniqueTitle = getUniqueTitle(title, existingTitles);

  return addDoc(todoListsCollection, {
    title: uniqueTitle,
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

function getUniqueTitle(title: string, existingTitles: Set<string>): string {
  if (!existingTitles.has(title)) return title;

  let counter = 1;
  while (existingTitles.has(`${title} (${counter})`)) {
    counter++;
  }

  return `${title} (${counter})`;
}

export async function updateTodoListTitle({
  id,
  title,
  userId,
}: UpdateTodoListTitlePayload) {
  const snapshot = await getDocs(
    query(todoListsCollection, where("userId", "==", userId)),
  );

  const existingTitles = new Set(
    snapshot.docs
      .filter((d) => d.id !== id) // виключаємо поточний список
      .map((d) => String(d.data().title ?? "")),
  );

  const uniqueTitle = getUniqueTitle(title, existingTitles);

  return updateDoc(doc(db, TODO_LISTS_COLLECTION, id), {
    title: uniqueTitle,
    updatedAt: serverTimestamp(),
  });
}
export function deleteTodoList(id: string) {
  return deleteDoc(doc(db, TODO_LISTS_COLLECTION, id));
}

export async function getTodoLists(userId: string): Promise<TodoList[]> {
  const todoListsQuery = query(
    todoListsCollection,
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
  );

  const snapshot = await getDocs(todoListsQuery);

  return snapshot.docs.map((snapshotDoc) => {
    const data = snapshotDoc.data();

    return {
      id: snapshotDoc.id,
      title: String(data.title ?? ""),
      userId: String(data.userId ?? ""),
      createdAt: (data.createdAt as Timestamp | null) ?? null,
      updatedAt: (data.updatedAt as Timestamp | null) ?? null,
    };
  });
}
