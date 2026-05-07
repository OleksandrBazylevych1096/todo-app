import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Field, FieldError, FieldLabel } from "@/shared/ui/field";
import { UserPlusIcon } from "lucide-react";
import { useState } from "react";
import type { CollaboratorRole } from "@/shared/types/todoList";
import type { TodoListDetail } from "../../../api/getTodoListByIdApi";

import { useAddCollaborator } from "./useAddCollaborator";

type CollaboratorsDialogProps = {
  todoList: TodoListDetail;
};

export function CollaboratorsDialog({ todoList }: CollaboratorsDialogProps) {
  const [open, setOpen] = useState(false);
  const {
    email,
    setEmail,
    role,
    setRole,
    error,
    handleAdd,
    isAdding,
  } = useAddCollaborator({
    listId: todoList.id,
    ownerUid: todoList.userId,
    currentCollaboratorUids: todoList.collaboratorUids,
    onSuccess: () => setOpen(false),
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <UserPlusIcon />
          Add collaborator
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add collaborator</DialogTitle>
          <DialogDescription>
            Invite a user to "{todoList.title}" by email.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3">
          <Field>
            <FieldLabel htmlFor="collaborator-email">Email</FieldLabel>
            <Input
              id="collaborator-email"
              type="email"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAdd();
                }
              }}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="collaborator-role">Role</FieldLabel>
            <Select
              value={role}
              onValueChange={(value) => setRole(value as CollaboratorRole)}
            >
              <SelectTrigger id="collaborator-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="viewer">Viewer</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </Field>

          {error && <FieldError>{error}</FieldError>}

          <Button onClick={handleAdd} disabled={isAdding}>
            {isAdding ? "Adding..." : "Add"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
