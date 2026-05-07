import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

import { useCreateTodoList } from "./useCreateTodoList";

type CreateTodoListDialogProps = {
  userId: string;
  ownerEmail: string;
};

export function CreateTodoListDialog({ userId, ownerEmail }: CreateTodoListDialogProps) {
  const {
    errors,
    open,
    handleOpenChange,
    onSubmit,
    register,
    handleSubmit,
    isCreating,
  } = useCreateTodoList(userId, ownerEmail);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>Create list</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a list</DialogTitle>
          <DialogDescription>
            Add a new task list to organize your todos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field data-invalid={Boolean(errors.title)}>
              <FieldLabel htmlFor="todo-list-title">List name</FieldLabel>
              <Input
                id="todo-list-title"
                placeholder="List name"
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              <FieldError errors={[errors.title]} />
            </Field>

            <FieldError errors={[errors.root]} />

            <div className="flex justify-end">
              <Button type="submit" disabled={isCreating}>
                {isCreating ? "Creating..." : "Create"}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
