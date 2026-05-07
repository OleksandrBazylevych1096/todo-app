import { createTodoList } from "@/pages/Home/api/todoListsApi";
import { getTodoListsQueryKey } from "@/shared/lib/queryKeys";
import {
  todoListSchema,
  type TodoListFormValues,
} from "@/pages/Home/todoListSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

export const useCreateTodoList = (userId: string, ownerEmail: string) => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm<TodoListFormValues>({
    resolver: zodResolver(todoListSchema),
    defaultValues: {
      title: "",
    },
  });
  const createTodoListMutation = useMutation({
    mutationFn: createTodoList,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getTodoListsQueryKey(userId),
      });
      reset();
      setOpen(false);
    },
    onError: () => {
      setError("root", {
        message: "Could not create the list. Please try again.",
      });
    },
  });

  const onSubmit: SubmitHandler<TodoListFormValues> = ({ title }) => {
    createTodoListMutation.mutate({ title, userId, ownerEmail });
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
    isCreating: createTodoListMutation.isPending,
  };
};
