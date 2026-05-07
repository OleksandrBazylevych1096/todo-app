import { deleteTodoList, type TodoList } from "@/pages/Home/api/todoListsApi";
import { getTodoListsQueryKey } from "@/pages/Home/lib/getTodoListsQueryKey";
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
