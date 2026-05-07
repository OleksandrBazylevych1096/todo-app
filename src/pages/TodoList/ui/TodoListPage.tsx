import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeftIcon } from "lucide-react";

import { useAuth } from "@/shared/lib/auth/useAuth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { routePaths } from "@/shared/config/routePaths";

import { getTodoListById } from "../api/getTodoListByIdApi";
import { getTodoListDetailQueryKey } from "../lib/getTodosQueryKey";
import { TodoItems } from "./TodoItems/TodoItems";
import { CreateTodoDialog } from "./TodoItems/TodoItem/CreateTodo/CreateTodoDialog";

export function TodoListPage() {
  const { id } = useParams<{ id: string }>();
  const { isLoading: isAuthLoading, user } = useAuth();

  const {
    data: todoList,
    error: todoListError,
    isLoading: isTodoListLoading,
  } = useQuery({
    queryKey: getTodoListDetailQueryKey(id!),
    queryFn: () => getTodoListById(id!),
    enabled: Boolean(id) && Boolean(user),
  });

  if (isAuthLoading || isTodoListLoading) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardContent>Loading...</CardContent>
      </Card>
    );
  }

  if (!user) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardDescription>Sign in to manage your tasks.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (todoListError) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardContent className="text-destructive">
          {todoListError.message}
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="grid gap-6">
      <div className="grid gap-2">
        <div>
          <Button variant="link" className="px-0" asChild>
            <Link to={routePaths.home}>
              <ArrowLeftIcon />
              Back to lists
            </Link>
          </Button>
        </div>
        <h1 className="text-3xl font-semibold">{todoList?.title}</h1>
        <p className="text-muted-foreground">
          Add, edit, and complete tasks in this list.
        </p>
      </div>

      <div>
        <CreateTodoDialog listId={id} />
      </div>

      <TodoItems listId={id} />
    </section>
  );
}
