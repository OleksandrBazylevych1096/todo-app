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
import { Textarea } from "@/shared/ui/textarea";

import { useCreateTodo } from "./useCreateTodo";

type CreateTodoDialogProps = {
  listId: string;
};

export function CreateTodoDialog({ listId }: CreateTodoDialogProps) {
  const {
    errors,
    open,
    handleOpenChange,
    onSubmit,
    register,
    handleSubmit,
    isCreating,
  } = useCreateTodo(listId);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>Add task</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a task</DialogTitle>
          <DialogDescription>
            Create a new task for this list.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field data-invalid={Boolean(errors.title)}>
              <FieldLabel htmlFor="todo-title">Task name</FieldLabel>
              <Input
                id="todo-title"
                placeholder="Task name"
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              <FieldError errors={[errors.title]} />
            </Field>

            <Field>
              <FieldLabel htmlFor="todo-description">
                Description
              </FieldLabel>
              <Textarea
                id="todo-description"
                placeholder="Description (optional)"
                rows={3}
                {...register("description")}
              />
            </Field>

            <FieldError errors={[errors.root]} />

            <div className="flex justify-end">
              <Button type="submit" disabled={isCreating}>
                {isCreating ? "Adding..." : "Add"}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
