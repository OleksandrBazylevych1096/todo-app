import { toggleTodo, type Todo } from "@/pages/TodoList/api/todosApi";
import { getTodosQueryKey } from "@/pages/TodoList/lib/getTodosQueryKey";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export const useToggleTodo = (listId: string, todo: Todo) => {
  const queryClient = useQueryClient();
  const toggleTodoMutation = useMutation({
    mutationFn: toggleTodo,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getTodosQueryKey(listId),
      });
    },
  });

  const handleToggle = () => {
    toggleTodoMutation.mutate({
      listId,
      todoId: todo.id,
      completed: !todo.completed,
    });
  };

  return {
    handleToggle,
    isToggling: toggleTodoMutation.isPending,
  };
};
