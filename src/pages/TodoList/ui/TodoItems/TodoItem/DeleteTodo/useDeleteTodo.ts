import { deleteTodo, type Todo } from "@/pages/TodoList/api/todosApi";
import { getTodosQueryKey } from "@/pages/TodoList/lib/getTodosQueryKey";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useState } from "react";

export const useDeleteTodo = (listId: string, todo: Todo) => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const deleteTodoMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getTodosQueryKey(listId),
      });
      setOpen(false);
    },
  });

  const handleDelete = () => {
    deleteTodoMutation.mutate({ listId, todoId: todo.id });
  };

  return {
    open,
    setOpen,
    handleDelete,
    isDeleting: deleteTodoMutation.isPending,
  };
};
