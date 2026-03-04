import { useState, useCallback } from 'react';
import type { TodoFilters } from '../types';

const defaultFilters: TodoFilters = {};

export function useTodoFilters(initial: TodoFilters = defaultFilters) {
  const [filters, setFilters] = useState<TodoFilters>(initial);

  const setSearch = useCallback((search: string) => {
    setFilters((f) => ({ ...f, search: search || undefined }));
  }, []);

  const setPriority = useCallback((priority: TodoFilters['priority']) => {
    setFilters((f) => ({ ...f, priority }));
  }, []);

  const setCompleted = useCallback((completed: boolean | undefined) => {
    setFilters((f) => ({ ...f, completed }));
  }, []);

  const setTags = useCallback((tags: string[] | undefined) => {
    setFilters((f) => ({ ...f, tags }));
  }, []);

  const reset = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  return {
    filters,
    setFilters,
    setSearch,
    setPriority,
    setCompleted,
    setTags,
    reset,
  };
}
