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
  type Timestamp,
} from "firebase/firestore";

import { db } from "@/shared/config/firebase";
import { getUniqueTitle } from "@/shared/lib/getUniqueTitle";
import { TODO_LISTS_COLLECTION } from "@/pages/Home/api/todoListsApi";

const TODOS_SUBCOLLECTION = "todos";

export type Todo = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
};

type CreateTodoPayload = {
  listId: string;
  title: string;
  description: string;
};

type UpdateTodoPayload = {
  listId: string;
  todoId: string;
  title: string;
  description: string;
};

type ToggleTodoPayload = {
  listId: string;
  todoId: string;
  completed: boolean;
};

type DeleteTodoPayload = {
  listId: string;
  todoId: string;
};

function todosCollection(listId: string) {
  return collection(db, TODO_LISTS_COLLECTION, listId, TODOS_SUBCOLLECTION);
}

function todoDoc(listId: string, todoId: string) {
  return doc(db, TODO_LISTS_COLLECTION, listId, TODOS_SUBCOLLECTION, todoId);
}

export async function getTodos(listId: string): Promise<Todo[]> {
  const todosQuery = query(
    todosCollection(listId),
    orderBy("createdAt", "desc"),
  );

  const snapshot = await getDocs(todosQuery);

  return snapshot.docs.map((snapshotDoc) => {
    const data = snapshotDoc.data();

    return {
      id: snapshotDoc.id,
      title: String(data.title ?? ""),
      description: String(data.description ?? ""),
      completed: Boolean(data.completed ?? false),
      createdAt: (data.createdAt as Timestamp | null) ?? null,
      updatedAt: (data.updatedAt as Timestamp | null) ?? null,
    };
  });
}


export async function createTodo({
  listId,
  title,
  description,
}: CreateTodoPayload) {
  const snapshot = await getDocs(query(todosCollection(listId)));

  const existingTitles = new Set(
    snapshot.docs.map((d) => String(d.data().title ?? "")),
  );

  const uniqueTitle = getUniqueTitle(title, existingTitles);

  return addDoc(todosCollection(listId), {
    title: uniqueTitle,
    description,
    completed: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateTodo({
  listId,
  todoId,
  title,
  description,
}: UpdateTodoPayload) {
  const snapshot = await getDocs(query(todosCollection(listId)));

  const existingTitles = new Set(
    snapshot.docs
      .filter((d) => d.id !== todoId)
      .map((d) => String(d.data().title ?? "")),
  );

  const uniqueTitle = getUniqueTitle(title, existingTitles);

  return updateDoc(todoDoc(listId, todoId), {
    title: uniqueTitle,
    description,
    updatedAt: serverTimestamp(),
  });
}

export async function toggleTodo({
  listId,
  todoId,
  completed,
}: ToggleTodoPayload) {
  return updateDoc(todoDoc(listId, todoId), {
    completed,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTodo({ listId, todoId }: DeleteTodoPayload) {
  return deleteDoc(todoDoc(listId, todoId));
}
