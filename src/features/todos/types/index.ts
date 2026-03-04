export type TodoPriority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: TodoPriority;
  dueDate: string | null;
  tags: string[];
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TodoFilters {
  priority?: TodoPriority;
  completed?: boolean;
  tags?: string[];
  search?: string;
}

export interface TodosListParams {
  page: number;
  pageSize: number;
  sortBy?: keyof Todo;
  sortOrder?: 'asc' | 'desc';
  filters?: TodoFilters;
}

export interface TodosListResponse {
  items: Todo[];
  total: number;
  page: number;
  pageSize: number;
}
