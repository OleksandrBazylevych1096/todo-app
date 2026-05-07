export const getTodoListsQueryKey = (userId: string) =>
  ["todoLists", userId] as const;

export const getTodosQueryKey = (listId: string) =>
  ["todos", listId] as const;

export const getTodoListDetailQueryKey = (listId: string) =>
  ["todoListDetail", listId] as const;
