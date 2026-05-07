import { useAuth } from "@/shared/lib/auth/useAuth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

import { TodoLists } from "./TodoLists/TodoLists";
import { CreateTodoListDialog } from "./TodoLists/TodoListsItem/CreateTodoList/CreateTodoListDialog";

export function HomePage() {
  const { isLoading: isAuthLoading, user } = useAuth();

  if (isAuthLoading) {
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
          <CardTitle>Todo Lists</CardTitle>
          <CardDescription>Sign in to manage your todo lists.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <section className="grid gap-6">
      <div className="grid gap-2">
        <h1 className="text-3xl font-semibold">Todo Lists</h1>
        <p className="text-muted-foreground">
          Create, rename, and delete your task lists.
        </p>
      </div>

      <div>
        <CreateTodoListDialog userId={user.uid} ownerEmail={user.email ?? ""} />
      </div>

      <TodoLists userId={user.uid} />
    </section>
  );
}
