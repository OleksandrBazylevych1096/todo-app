import { getUserByEmail } from "@/shared/api/usersApi";
import {
  addCollaborator,
  type CollaboratorRole,
} from "../../../api/collaboratorsApi";
import {
  getTodoListDetailQueryKey,
  getTodoListsQueryKey,
} from "@/shared/lib/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

type UseAddCollaboratorOptions = {
  listId: string;
  ownerUid: string;
  currentCollaboratorUids: string[];
  onSuccess?: () => void;
};

export const useAddCollaborator = ({
  listId,
  ownerUid,
  currentCollaboratorUids,
  onSuccess,
}: UseAddCollaboratorOptions) => {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<CollaboratorRole>("viewer");
  const [error, setError] = useState<string | null>(null);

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
      setEmail("");
      setError(null);
      onSuccess?.();
    },
    onError: () => {
      setError("Could not add collaborator. Please try again.");
    },
  });

  const handleAdd = async () => {
    setError(null);

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setError("Please enter an email address.");
      return;
    }

    const userProfile = await getUserByEmail(trimmedEmail);

    if (!userProfile) {
      setError("No user found with this email.");
      return;
    }

    if (userProfile.uid === ownerUid) {
      setError("You cannot add yourself as a collaborator.");
      return;
    }

    if (currentCollaboratorUids.includes(userProfile.uid)) {
      setError("This user is already a collaborator.");
      return;
    }

    addCollaboratorMutation.mutate({
      listId,
      uid: userProfile.uid,
      email: trimmedEmail,
      role,
    });
  };

  return {
    email,
    setEmail,
    role,
    setRole,
    error,
    handleAdd,
    isAdding: addCollaboratorMutation.isPending,
  };
};
