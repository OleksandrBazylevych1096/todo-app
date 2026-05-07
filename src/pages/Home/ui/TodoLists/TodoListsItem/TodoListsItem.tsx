import type { TodoList } from "@/pages/Home/api/todoListsApi";
import { Card, CardHeader, CardTitle } from "@/shared/ui/card";
import { EditTodoListDialog } from "./EditTodoList/EditTodoListDialog";
import { DeleteTodoListDialog } from "./DeleteTodoList/DeleteTodoListDialog";

type TodoListItemProps = {
  todoList: TodoList;
};

export function TodoListsItem({ todoList }: TodoListItemProps) {
  return (
    <Card>
      <CardHeader className="grid-cols-[1fr_auto] items-center">
        <CardTitle>{todoList.title}</CardTitle>
        <div className="flex gap-2">
          <EditTodoListDialog todoList={todoList} />
          <DeleteTodoListDialog todoList={todoList} />
        </div>
      </CardHeader>
    </Card>
  );
}
