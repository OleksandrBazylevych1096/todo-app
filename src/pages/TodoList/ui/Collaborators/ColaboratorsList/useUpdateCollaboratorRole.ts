import { updateCollaboratorRole } from "@/pages/TodoList/api/collaboratorsApi";
import type { CollaboratorRole } from "@/pages/TodoList/api/collaboratorsApi";
import {
  getTodoListDetailQueryKey,
  getTodoListsQueryKey,
} from "@/shared/lib/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type UseUpdateCollaboratorRoleOptions = {
  listId: string;
  ownerUid: string;
};

export const useUpdateCollaboratorRole = ({
  listId,
  ownerUid,
}: UseUpdateCollaboratorRoleOptions) => {
  const queryClient = useQueryClient();

  const updateRoleMutation = useMutation({
    mutationFn: updateCollaboratorRole,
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

  const handleUpdateRole = (uid: string, email: string, role: CollaboratorRole) => {
    updateRoleMutation.mutate({ listId, uid, email, role });
  };

  return {
    handleUpdateRole,
    isUpdatingRole: updateRoleMutation.isPending,
  };
};
