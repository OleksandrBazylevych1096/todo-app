import { createTodo } from "@/pages/TodoList/api/todosApi";
import { getTodosQueryKey } from "@/pages/TodoList/lib/getTodosQueryKey";
import {
  todoSchema,
  type TodoFormValues,
} from "@/pages/TodoList/todoSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

export const useCreateTodo = (listId: string) => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm<TodoFormValues>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });
  const createTodoMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getTodosQueryKey(listId),
      });
      reset();
      setOpen(false);
    },
    onError: () => {
      setError("root", {
        message: "Could not create the task. Please try again.",
      });
    },
  });

  const onSubmit: SubmitHandler<TodoFormValues> = ({ title, description }) => {
    createTodoMutation.mutate({ listId, title, description });
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      reset();
    }
  };

  return {
    open,
    handleOpenChange,
    onSubmit,
    register,
    errors,
    handleSubmit,
    isCreating: createTodoMutation.isPending,
  };
};
