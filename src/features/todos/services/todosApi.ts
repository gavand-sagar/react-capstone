import { apiClient } from '../../../api';
import type { Todo, TodosListParams, TodosListResponse } from '../types';

const BASE = '/todos';

export const todosApi = {
  getList: async (params: TodosListParams): Promise<TodosListResponse> => {
    const { page, pageSize, sortBy, sortOrder, filters } = params;
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(page));
    searchParams.set('pageSize', String(pageSize));
    if (sortBy) searchParams.set('sortBy', sortBy);
    if (sortOrder) searchParams.set('sortOrder', sortOrder);
    if (filters?.search) searchParams.set('search', filters.search);
    if (filters?.priority) searchParams.set('priority', filters.priority);
    if (typeof filters?.completed === 'boolean') searchParams.set('completed', String(filters.completed));
    if (filters?.tags?.length) searchParams.set('tags', filters.tags.join(','));

    const { data } = await apiClient.get<TodosListResponse>(`${BASE}?${searchParams.toString()}`);
    return data;
  },

  getById: async (id: string): Promise<Todo> => {
    const { data } = await apiClient.get<Todo>(`${BASE}/${id}`);
    return data;
  },

  create: async (body: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>): Promise<Todo> => {
    const { data } = await apiClient.post<Todo>(BASE, body);
    return data;
  },

  update: async (id: string, body: Partial<Pick<Todo, 'title' | 'description' | 'priority' | 'dueDate' | 'tags' | 'completed'>>): Promise<Todo> => {
    const { data } = await apiClient.patch<Todo>(`${BASE}/${id}`, body);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${BASE}/${id}`);
  },
};
