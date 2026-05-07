import {
  updateTodo,
  type Todo,
} from "@/pages/TodoList/api/todosApi";
import { getTodosQueryKey } from "@/pages/TodoList/lib/getTodosQueryKey";
import {
  todoSchema,
  type TodoFormValues,
} from "@/pages/TodoList/todoSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

export const useEditTodo = (listId: string, todo: Todo) => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm<TodoFormValues>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: todo.title,
      description: todo.description,
    },
  });
  const updateTodoMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getTodosQueryKey(listId),
      });

      const todos = queryClient.getQueryData<Todo[]>(
        getTodosQueryKey(listId),
      );
      const updated = todos?.find((t) => t.id === todo.id);

      reset({
        title: updated?.title ?? todo.title,
        description: updated?.description ?? todo.description,
      });
      setOpen(false);
    },
    onError: () => {
      setError("root", {
        message: "Could not update the task. Please try again.",
      });
    },
  });

  const onSubmit: SubmitHandler<TodoFormValues> = ({ title, description }) => {
    updateTodoMutation.mutate({
      listId,
      todoId: todo.id,
      title,
      description,
    });
  };

  const handleCancel = () => {
    reset({
      title: todo.title,
      description: todo.description,
    });
    setOpen(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      reset({
        title: todo.title,
        description: todo.description,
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
    isUpdating: updateTodoMutation.isPending,
  };
};
