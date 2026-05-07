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
import { getUniqueTitle } from "@/shared/lib/getUniqueTitle";
import { TODO_LISTS_COLLECTION } from "@/shared/config/collections";
import { parseCollaborators } from "@/shared/lib/parseCollaborators";
import type { TodoList } from "@/shared/types/todoList";

type CreateTodoListPayload = {
  title: string;
  userId: string;
  ownerEmail: string;
};

type UpdateTodoListTitlePayload = {
  id: string;
  title: string;
  userId: string;
};

const todoListsCollection = collection(db, TODO_LISTS_COLLECTION);

export async function createTodoList({ title, userId, ownerEmail }: CreateTodoListPayload) {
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
    ownerEmail,
    collaborators: {},
    collaboratorUids: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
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
      .filter((d) => d.id !== id)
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

function parseTodoListDoc(snapshotDoc: import("firebase/firestore").QueryDocumentSnapshot): TodoList {
  const data = snapshotDoc.data();

  return {
    id: snapshotDoc.id,
    title: String(data.title ?? ""),
    userId: String(data.userId ?? ""),
    ownerEmail: String(data.ownerEmail ?? ""),
    collaborators: parseCollaborators(data.collaborators ?? {}),
    collaboratorUids: Array.isArray(data.collaboratorUids)
      ? data.collaboratorUids.map(String)
      : [],
    createdAt: (data.createdAt as Timestamp | null) ?? null,
    updatedAt: (data.updatedAt as Timestamp | null) ?? null,
  };
}

export async function getTodoLists(userId: string): Promise<TodoList[]> {
  const ownedQuery = query(
    todoListsCollection,
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
  );

  const sharedQuery = query(
    todoListsCollection,
    where("collaboratorUids", "array-contains", userId),
    orderBy("createdAt", "desc"),
  );

  const [ownedSnapshot, sharedSnapshot] = await Promise.all([
    getDocs(ownedQuery),
    getDocs(sharedQuery),
  ]);

  const allLists = new Map<string, TodoList>();

  for (const d of ownedSnapshot.docs) {
    allLists.set(d.id, parseTodoListDoc(d));
  }
  for (const d of sharedSnapshot.docs) {
    if (!allLists.has(d.id)) {
      allLists.set(d.id, parseTodoListDoc(d));
    }
  }

  return Array.from(allLists.values());
}
