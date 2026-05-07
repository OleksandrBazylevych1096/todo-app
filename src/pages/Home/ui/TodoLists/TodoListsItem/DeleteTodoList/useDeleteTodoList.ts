import { deleteTodoList } from "@/pages/Home/api/todoListsApi";
import type { TodoList } from "@/shared/types/todoList";
import { getTodoListsQueryKey } from "@/shared/lib/queryKeys";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useState } from "react";

export const useDeleteTodoList = (todoList: TodoList) => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const deleteTodoListMutation = useMutation({
    mutationFn: deleteTodoList,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getTodoListsQueryKey(todoList.userId),
      });
      setOpen(false);
    },
  });

  const handleDelete = () => {
    deleteTodoListMutation.mutate(todoList.id);
  };

  return {
    open,
    setOpen,
    handleDelete,
    isDeleting: deleteTodoListMutation.isPending,
  };
};
