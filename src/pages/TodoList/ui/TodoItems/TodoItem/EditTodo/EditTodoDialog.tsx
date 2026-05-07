import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { type Todo } from "@/pages/TodoList/api/todosApi";

import { useEditTodo } from "./useEditTodo";

type EditTodoDialogProps = {
  listId: string;
  todo: Todo;
};

export function EditTodoDialog({ listId, todo }: EditTodoDialogProps) {
  const {
    open,
    handleOpenChange,
    onSubmit,
    handleCancel,
    errors,
    handleSubmit,
    register,
    isUpdating,
  } = useEditTodo(listId, todo);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit task</DialogTitle>
          <DialogDescription>Update the task details.</DialogDescription>
        </DialogHeader>

        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <Field data-invalid={Boolean(errors.title)}>
            <FieldLabel htmlFor="edit-todo-title">Task name</FieldLabel>
            <Input
              id="edit-todo-title"
              aria-label="Task title"
              aria-invalid={Boolean(errors.title)}
              {...register("title")}
            />
            <FieldError errors={[errors.title]} />
          </Field>

          <Field>
            <FieldLabel htmlFor="edit-todo-description">
              Description
            </FieldLabel>
            <Textarea
              id="edit-todo-description"
              aria-label="Task description"
              rows={3}
              {...register("description")}
            />
          </Field>

          <FieldError errors={[errors.root]} />
          <DialogFooter className="mx-0 mb-0 rounded-none border-t-0 bg-transparent p-0">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isUpdating}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isUpdating}>
              {isUpdating ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
