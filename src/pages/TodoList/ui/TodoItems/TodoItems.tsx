import { useQuery } from "@tanstack/react-query";

import { Card, CardContent } from "@/shared/ui/card";

import { getTodos } from "../../api/todosApi";
import { TodoItem } from "./TodoItem/TodoItem";
import { getTodosQueryKey } from "../../lib/getTodosQueryKey";

type TodoItemsProps = {
  listId: string;
};

export function TodoItems({ listId }: TodoItemsProps) {
  const {
    data: todos = [],
    error: todosError,
    isLoading: isTodosLoading,
  } = useQuery({
    queryKey: getTodosQueryKey(listId),
    queryFn: () => getTodos(listId),
  });

  if (isTodosLoading) {
    return (
      <Card>
        <CardContent>Loading tasks...</CardContent>
      </Card>
    );
  }

  if (todosError) {
    return (
      <Card>
        <CardContent className="text-destructive">
          {todosError.message}
        </CardContent>
      </Card>
    );
  }

  if (todos.length === 0) {
    return (
      <Card>
        <CardContent>No tasks yet.</CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} listId={listId} todo={todo} />
      ))}
    </div>
  );
}
