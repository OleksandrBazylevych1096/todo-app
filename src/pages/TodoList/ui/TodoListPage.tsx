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
import { getTodoListDetailQueryKey } from "@/shared/lib/queryKeys";
import { useUserRole } from "../lib/useUserRole";
import { TodoItems } from "./TodoItems/TodoItems";
import { CreateTodoDialog } from "./TodoItems/TodoItem/CreateTodo/CreateTodoDialog";
import { CollaboratorsList } from "./Collaborators/CollaboratorsList/CollaboratorsList";
import { CollaboratorsDialog } from "./Collaborators/CollaboratorsDialog/CollaboratorsDialog";

export function TodoListPage() {
  const { id } = useParams<{ id: string }>();
  const listId = id;
  const { isLoading: isAuthLoading, user } = useAuth();

  const {
    data: todoList,
    error: todoListError,
    isLoading: isTodoListLoading,
  } = useQuery({
    queryKey: getTodoListDetailQueryKey(listId ?? ""),
    queryFn: () => getTodoListById(listId ?? ""),
    enabled: Boolean(listId) && Boolean(user),
  });

  const role = useUserRole(todoList);
  const canEdit = role === "owner" || role === "admin";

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

  if (!listId) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardContent className="text-destructive">
          Todo list id is missing.
        </CardContent>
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

      <div className="flex gap-2">
        {canEdit && <CreateTodoDialog listId={listId} />}
        {role === "owner" && todoList && (
          <CollaboratorsDialog todoList={todoList} />
        )}
      </div>

      {todoList && <CollaboratorsList todoList={todoList} role={role} />}

      <TodoItems listId={listId} role={role} />
    </section>
  );
}
