import { useQuery } from "@tanstack/react-query";

import { Card, CardContent } from "@/shared/ui/card";

import { getTodoLists } from "../../api/todoListsApi";
import { TodoListsItem } from "./TodoListsItem/TodoListsItem";
import { getTodoListsQueryKey } from "../../lib/getTodoListsQueryKey";

type TodoListsProps = {
  userId: string;
};

export function TodoLists({ userId }: TodoListsProps) {
  const {
    data: todoLists = [],
    error: todoListsError,
    isLoading: isTodoListsLoading,
  } = useQuery({
    queryKey: getTodoListsQueryKey(userId),
    queryFn: () => getTodoLists(userId),
  });

  if (isTodoListsLoading) {
    return (
      <Card>
        <CardContent>Loading lists...</CardContent>
      </Card>
    );
  }

  if (todoListsError) {
    return (
      <Card>
        <CardContent className="text-destructive">
          {todoListsError.message}
        </CardContent>
      </Card>
    );
  }

  if (todoLists.length === 0) {
    return (
      <Card>
        <CardContent>No lists yet.</CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-3">
      {todoLists.map((todoList) => (
        <TodoListsItem key={todoList.id} todoList={todoList} />
      ))}
    </div>
  );
}
