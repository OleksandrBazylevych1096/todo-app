import type { Todo } from "@/pages/TodoList/api/todosApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";
import { EditTodoDialog } from "./EditTodo/EditTodoDialog";
import { DeleteTodoDialog } from "./DeleteTodo/DeleteTodoDialog";
import { useToggleTodo } from "./ToggleTodo/useToggleTodo";

type TodoItemProps = {
  listId: string;
  todo: Todo;
};

export function TodoItem({ listId, todo }: TodoItemProps) {
  const { handleToggle, isToggling } = useToggleTodo(listId, todo);

  return (
    <Card>
      <CardHeader className="grid-cols-[auto_1fr_auto] items-center gap-3">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={handleToggle}
          disabled={isToggling}
          aria-label={`Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`}
        />
        <CardTitle
          className={todo.completed ? "line-through text-muted-foreground" : ""}
        >
          {todo.title}
        </CardTitle>
        <div className="flex gap-2">
          <EditTodoDialog listId={listId} todo={todo} />
          <DeleteTodoDialog listId={listId} todo={todo} />
        </div>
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
