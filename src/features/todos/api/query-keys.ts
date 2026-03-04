import type { TodoFilters } from '../types';

export const todosKeys = {
  all: ['todos'] as const,
  lists: () => [...todosKeys.all, 'list'] as const,
  list: (params: {
    page: number;
    pageSize: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    filters?: TodoFilters;
  }) => [...todosKeys.lists(), params] as const,
  details: () => [...todosKeys.all, 'detail'] as const,
  detail: (id: string) => [...todosKeys.details(), id] as const,
};
