import { getUserByEmail } from "@/shared/api/usersApi";
import { addCollaborator } from "@/pages/TodoList/api/collaboratorsApi";
import {
  getTodoListDetailQueryKey,
  getTodoListsQueryKey,
} from "@/shared/lib/queryKeys";
import {
  collaboratorSchema,
  type CollaboratorFormValues,
} from "@/pages/TodoList/collaboratorSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

type UseAddCollaboratorOptions = {
  listId: string;
  ownerUid: string;
  currentCollaboratorUids: string[];
};

export const useAddCollaborator = ({
  listId,
  ownerUid,
  currentCollaboratorUids,
}: UseAddCollaboratorOptions) => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
    setValue,
    watch,
  } = useForm<CollaboratorFormValues>({
    resolver: zodResolver(collaboratorSchema),
    defaultValues: {
      email: "",
      role: "viewer",
    },
  });

  const role = watch("role");

  const addCollaboratorMutation = useMutation({
    mutationFn: addCollaborator,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: getTodoListDetailQueryKey(listId),
        }),
        queryClient.invalidateQueries({
          queryKey: getTodoListsQueryKey(ownerUid),
        }),
      ]);
      reset();
      setOpen(false);
    },
    onError: () => {
      setError("root", {
        message: "Could not add collaborator. Please try again.",
      });
    },
  });

  const onSubmit: SubmitHandler<CollaboratorFormValues> = async ({
    email,
    role,
  }) => {
    const trimmedEmail = email.toLowerCase();

    const userProfile = await getUserByEmail(trimmedEmail);

    if (!userProfile) {
      setError("email", { message: "No user found with this email." });
      return;
    }

    if (userProfile.uid === ownerUid) {
      setError("email", {
        message: "You cannot add yourself as a collaborator.",
      });
      return;
    }

    if (currentCollaboratorUids.includes(userProfile.uid)) {
      setError("email", { message: "This user is already a collaborator." });
      return;
    }

    addCollaboratorMutation.mutate({
      listId,
      uid: userProfile.uid,
      email: trimmedEmail,
      role,
    });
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
    role,
    setRole: (value: CollaboratorFormValues["role"]) =>
      setValue("role", value),
    isAdding: addCollaboratorMutation.isPending,
  };
};
