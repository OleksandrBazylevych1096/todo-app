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
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { UserPlusIcon } from "lucide-react";
import type { CollaboratorRole } from "@/shared/types/todoList";
import type { TodoListDetail } from "@/pages/TodoList/api/getTodoListByIdApi";

import { useAddCollaborator } from "./useAddCollaborator";

type CollaboratorsDialogProps = {
  todoList: TodoListDetail;
};

export function CollaboratorsDialog({ todoList }: CollaboratorsDialogProps) {
  const {
    open,
    handleOpenChange,
    onSubmit,
    register,
    errors,
    handleSubmit,
    role,
    setRole,
    isAdding,
  } = useAddCollaborator({
    listId: todoList.id,
    ownerUid: todoList.userId,
    currentCollaboratorUids: todoList.collaboratorUids,
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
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

        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field data-invalid={Boolean(errors.email)}>
              <FieldLabel htmlFor="collaborator-email">Email</FieldLabel>
              <Input
                id="collaborator-email"
                type="email"
                placeholder="user@example.com"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
              />
              <FieldError errors={[errors.email]} />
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

            <FieldError errors={[errors.root]} />

            <div className="flex justify-end">
              <Button type="submit" disabled={isAdding}>
                {isAdding ? "Adding..." : "Add"}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
