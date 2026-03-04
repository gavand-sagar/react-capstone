import { useMutation, useQueryClient } from '@tanstack/react-query';
import { todosApi } from '../services/todosApi';
import { todosKeys } from '../api/query-keys';
import type { Todo } from '../types';

type UpdatePayload = Partial<Pick<Todo, 'title' | 'description' | 'priority' | 'dueDate' | 'tags' | 'completed'>>;

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...payload }: { id: string } & UpdatePayload) => todosApi.update(id, payload),
    onMutate: async ({ id, ...payload }) => {
      await queryClient.cancelQueries({ queryKey: todosKeys.lists() });
      const previous = queryClient.getQueriesData({ queryKey: todosKeys.lists() });
      queryClient.setQueriesData(
        { queryKey: todosKeys.lists() },
        (old: { items: Todo[] } | undefined) => {
          if (!old) return old;
          return {
            ...old,
            items: old.items.map((todo) =>
              todo.id === id ? { ...todo, ...payload, updatedAt: new Date().toISOString() } : todo
            ),
          };
        }
      );
      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        context.previous.forEach(([key, data]) => queryClient.setQueryData(key as unknown[], data));
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todosKeys.lists() });
    },
  });
}
