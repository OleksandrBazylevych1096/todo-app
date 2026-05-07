import type { Todo } from "@/pages/TodoList/api/todosApi";
import type { UserRole } from "@/pages/TodoList/lib/useUserRole";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";
import { EditTodoDialog } from "./EditTodo/EditTodoDialog";
import { DeleteTodoDialog } from "./DeleteTodo/DeleteTodoDialog";
import { useToggleTodo } from "./ToggleTodo/useToggleTodo";

type TodoItemProps = {
  listId: string;
  todo: Todo;
  role: UserRole;
};

export function TodoItem({ listId, todo, role }: TodoItemProps) {
  const { handleToggle, isToggling } = useToggleTodo(listId, todo);
  const canEdit = role === "owner" || role === "admin";

  return (
    <Card>
      <CardHeader className="grid-cols-[auto_1fr_auto] items-center gap-3">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={handleToggle}
          disabled={isToggling}
        />
        <CardTitle
          className={todo.completed ? "line-through text-muted-foreground" : ""}
        >
          {todo.title}
        </CardTitle>
        {canEdit && (
          <div className="flex gap-2">
            <EditTodoDialog listId={listId} todo={todo} />
            <DeleteTodoDialog listId={listId} todo={todo} />
          </div>
        )}
      </CardHeader>
      {todo.description && (
        <CardContent>
          <p
            className={
              todo.completed
                ? "text-muted-foreground line-through"
                : "text-muted-foreground"
            }
          >
            {todo.description}
          </p>
        </CardContent>
      )}
    </Card>
  );
}
