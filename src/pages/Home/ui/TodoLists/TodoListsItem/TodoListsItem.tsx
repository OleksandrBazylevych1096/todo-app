import { useNavigate } from "react-router";
import type { TodoList } from "@/shared/types/todoList";
import { Card, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { useAuth } from "@/shared/lib/auth/useAuth";
import { EditTodoListDialog } from "./EditTodoList/EditTodoListDialog";
import { DeleteTodoListDialog } from "./DeleteTodoList/DeleteTodoListDialog";

type TodoListItemProps = {
  todoList: TodoList;
};

export function TodoListsItem({ todoList }: TodoListItemProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isOwner = user?.uid === todoList.userId;

  const handleCardClick = () => {
    navigate(`/todo-list/${todoList.id}`);
  }

  return (
    <Card
      className="cursor-pointer transition-colors hover:bg-accent/50"
      onClick={handleCardClick}
    >
      <CardHeader className="grid-cols-[1fr_auto] items-center">
        <div className="flex items-center gap-2">
          <CardTitle>{todoList.title}</CardTitle>
          {!isOwner && (
            <Badge variant="secondary">
              {`Shared by ${todoList.ownerEmail}`}
            </Badge>
          )}
        </div>
        {isOwner && (
          <div
            className="flex gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <EditTodoListDialog todoList={todoList} />
            <DeleteTodoListDialog todoList={todoList} />
          </div>
        )}
      </CardHeader>
    </Card>
  );
}
