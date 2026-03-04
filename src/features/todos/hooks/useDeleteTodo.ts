import { useMutation, useQueryClient } from '@tanstack/react-query';
import { todosApi } from '../services/todosApi';
import { todosKeys } from '../api/query-keys';
import type { Todo, TodosListResponse } from '../types';

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => todosApi.delete(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: todosKeys.lists() });
      const previous = queryClient.getQueriesData({ queryKey: todosKeys.lists() });
      queryClient.setQueriesData(
        { queryKey: todosKeys.lists() },
        (old: TodosListResponse | undefined) => {
          if (!old) return old;
          return {
            ...old,
            items: old.items.filter((todo: Todo) => todo.id !== id),
            total: Math.max(0, old.total - 1),
          };
        }
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        context.previous.forEach(([key, data]) => queryClient.setQueryData(key as unknown[], data));
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todosKeys.lists() });
    },
  });
}
