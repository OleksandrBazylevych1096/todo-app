import { removeCollaborator } from "@/pages/TodoList/api/collaboratorsApi";
import {
  getTodoListDetailQueryKey,
  getTodoListsQueryKey,
} from "@/shared/lib/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type UseRemoveCollaboratorOptions = {
  listId: string;
  ownerUid: string;
};

export const useRemoveCollaborator = ({
  listId,
  ownerUid,
}: UseRemoveCollaboratorOptions) => {
  const queryClient = useQueryClient();

  const removeCollaboratorMutation = useMutation({
    mutationFn: removeCollaborator,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: getTodoListDetailQueryKey(listId),
        }),
        queryClient.invalidateQueries({
          queryKey: getTodoListsQueryKey(ownerUid),
        }),
      ]);
    },
  });

  const handleRemove = (uid: string) => {
    removeCollaboratorMutation.mutate({ listId, uid });
  };

  return {
    handleRemove,
    isRemoving: removeCollaboratorMutation.isPending,
  };
};
