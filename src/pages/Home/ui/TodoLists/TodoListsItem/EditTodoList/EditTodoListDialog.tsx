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
import { Field, FieldError } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { type TodoList } from "@/pages/Home/api/todoListsApi";

import { useEditTodoList } from "./useEditTodoList";

type EditTodoListDialogProps = {
  todoList: TodoList;
};

export function EditTodoListDialog({ todoList }: EditTodoListDialogProps) {
  const {
    open,
    handleOpenChange,
    onSubmit,
    handleCancel,
    errors,
    handleSubmit,
    register,
    isUpdating,
  } = useEditTodoList(todoList);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit list</DialogTitle>
          <DialogDescription>Rename this task list.</DialogDescription>
        </DialogHeader>

        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <Field data-invalid={Boolean(errors.title)}>
            <Input
              aria-label="List title"
              aria-invalid={Boolean(errors.title)}
              {...register("title")}
            />
            <FieldError errors={[errors.title]} />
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
