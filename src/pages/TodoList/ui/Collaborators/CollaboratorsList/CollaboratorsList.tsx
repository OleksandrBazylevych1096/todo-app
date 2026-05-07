import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { UsersIcon } from "lucide-react";
import type { CollaboratorRole } from "@/shared/types/todoList";
import type { TodoListDetail } from "../../../api/getTodoListByIdApi";
import type { UserRole } from "../../../lib/useUserRole";

import { useRemoveCollaborator } from "./useRemoveCollaborator";
import { useUpdateCollaboratorRole } from "./useUpdateCollaboratorRole";

type CollaboratorsListProps = {
  todoList: TodoListDetail;
  role: UserRole;
};

export function CollaboratorsList({ todoList, role }: CollaboratorsListProps) {
  const collaboratorEntries = Object.entries(todoList.collaborators);
  const isOwner = role === "owner";

  const { handleRemove, isRemoving } = useRemoveCollaborator({
    listId: todoList.id,
    ownerUid: todoList.userId,
  });

  const { handleUpdateRole, isUpdatingRole } = useUpdateCollaboratorRole({
    listId: todoList.id,
    ownerUid: todoList.userId,
  });

  if (collaboratorEntries.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UsersIcon className="size-4" />
          Collaborators
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          {collaboratorEntries.map(([uid, collab]) => (
            <div
              key={uid}
              className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-lg border px-3 py-2"
            >
              <span className="truncate text-sm leading-4 ">
                {collab.email}
              </span>
              <div className="flex items-center gap-2">
                {isOwner ? (
                  <Select
                    value={collab.role}
                    onValueChange={(value) =>
                      handleUpdateRole(
                        uid,
                        collab.email,
                        value as CollaboratorRole,
                      )
                    }
                    disabled={isUpdatingRole}
                  >
                    <SelectTrigger className="h-6 w-24 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="viewer">Viewer</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge
                    variant={collab.role === "admin" ? "default" : "secondary"}
                  >
                    {collab.role}
                  </Badge>
                )}
                {isOwner && (
                  <Button
                    variant="destructive"
                    size="xs"
                    onClick={() => handleRemove(uid)}
                    disabled={isRemoving}
                  >
                    Remove
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
