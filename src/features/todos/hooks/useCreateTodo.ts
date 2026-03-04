import { useMutation, useQueryClient } from '@tanstack/react-query';
import { todosApi } from '../services/todosApi';
import { todosKeys } from '../api/query-keys';
import type { Todo } from '../types';

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => todosApi.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todosKeys.lists() });
    },
  });
}
