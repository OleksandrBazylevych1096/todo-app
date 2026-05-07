import { updateTodoListTitle } from "../../../../api/todoListsApi";
import type { TodoList } from "@/shared/types/todoList";
import { getTodoListsQueryKey } from "@/shared/lib/queryKeys";
import {
  todoListSchema,
  type TodoListFormValues,
} from "../../../../todoListSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

export const useEditTodoList = (todoList: TodoList) => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm<TodoListFormValues>({
    resolver: zodResolver(todoListSchema),
    defaultValues: {
      title: todoList.title,
    },
  });
  const updateTodoListMutation = useMutation({
    mutationFn: updateTodoListTitle,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getTodoListsQueryKey(todoList.userId),
      });

      const lists = queryClient.getQueryData<TodoList[]>(
        getTodoListsQueryKey(todoList.userId),
      );
      const updated = lists?.find((l) => l.id === todoList.id);

      reset({ title: updated?.title ?? todoList.title });
      setOpen(false);
    },
    onError: () => {
      setError("root", {
        message: "Could not update the list. Please try again.",
      });
    },
  });

  const onSubmit: SubmitHandler<TodoListFormValues> = ({ title }) => {
    updateTodoListMutation.mutate({
      id: todoList.id,
      title,
      userId: todoList.userId,
    });
  };

  const handleCancel = () => {
    reset({
      title: todoList.title,
    });
    setOpen(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      reset({
        title: todoList.title,
      });
    }
  };
  return {
    open,
    handleOpenChange,
    onSubmit,
    handleCancel,
    errors,
    handleSubmit,
    register,
    isUpdating: updateTodoListMutation.isPending,
  };
};
