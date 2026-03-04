import { useQuery } from '@tanstack/react-query';
import { todosApi } from '../services/todosApi';
import { todosKeys } from '../api/query-keys';
import type { TodosListParams } from '../types';

export function useTodos(params: TodosListParams) {
  return useQuery({
    queryKey: todosKeys.list({
      page: params.page,
      pageSize: params.pageSize,
      sortBy: params.sortBy,
      sortOrder: params.sortOrder,
      filters: params.filters,
    }),
    queryFn: () => todosApi.getList(params),
  });
}
