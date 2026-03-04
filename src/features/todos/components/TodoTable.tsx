import { useMemo, useState } from 'react';
import { DataGrid, type GridColDef, type GridSortModel } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Skeleton, ErrorMessage, Button } from '../../../components';
import { useTodos, useDeleteTodo, useUpdateTodo, useTodoFilters } from '../hooks';
import { TodoTableToolbar } from './TodoTableToolbar';
import { TodoWizard } from './TodoWizard';
import type { Todo, TodoPriority } from '../types';

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

export function TodoTable() {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [sortModel, setSortModel] = useState<GridSortModel>([{ field: 'createdAt', sort: 'desc' }]);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);

  const { filters, setSearch, setPriority } = useTodoFilters();
  const listParams = useMemo(
    () => ({
      page,
      pageSize,
      sortBy: (sortModel[0]?.field as keyof Todo) ?? 'createdAt',
      sortOrder: (sortModel[0]?.sort as 'asc' | 'desc') ?? 'desc',
      filters: {
        ...filters,
        search: filters.search || undefined,
        priority: (filters.priority as TodoPriority | undefined) || undefined,
      },
    }),
    [page, pageSize, sortModel, filters]
  );

  const { data, isLoading, isError, error, refetch } = useTodos(listParams);
  const deleteTodo = useDeleteTodo();
  const updateTodo = useUpdateTodo();

  const rows = data?.items ?? [];
  const totalRows = data?.total ?? 0;

  const columns: GridColDef<Todo>[] = useMemo(
    () => [
      { field: 'title', headerName: 'Title', flex: 1, minWidth: 150 },
      { field: 'description', headerName: 'Description', flex: 1, minWidth: 150 },
      {
        field: 'priority',
        headerName: 'Priority',
        width: 100,
        valueGetter: (_, row) => row.priority,
      },
      {
        field: 'dueDate',
        headerName: 'Due Date',
        width: 120,
        valueGetter: (_, row) => (row.dueDate ? new Date(row.dueDate).toLocaleDateString() : '—'),
      },
      {
        field: 'tags',
        headerName: 'Tags',
        width: 120,
        valueGetter: (_, row) => (Array.isArray(row.tags) ? row.tags.join(', ') : ''),
      },
      {
        field: 'completed',
        headerName: 'Done',
        type: 'boolean',
        width: 80,
        renderCell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.completed}
            onChange={(e) => updateTodo.mutate({ id: row.id, completed: e.target.checked })}
            aria-label={`Mark ${row.title} as ${row.completed ? 'incomplete' : 'complete'}`}
          />
        ),
      },
      {
        field: 'actions',
        headerName: 'Actions',
        width: 120,
        sortable: false,
        renderCell: ({ row }) => (
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Button size="small" onClick={() => { setEditTodo(row); setWizardOpen(true); }}>
              Edit
            </Button>
            <Button
              size="small"
              color="error"
              onClick={() => deleteTodo.mutate(row.id)}
              disabled={deleteTodo.isPending}
            >
              Delete
            </Button>
          </Box>
        ),
      },
    ],
    [updateTodo, deleteTodo]
  );

  if (isError) {
    return (
      <ErrorMessage error={error ?? 'Failed to load todos'} onRetry={() => refetch()} />
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      <TodoTableToolbar
        search={filters.search ?? ''}
        onSearchChange={setSearch}
        priorityFilter={(filters.priority as TodoPriority) ?? ''}
        onPriorityFilterChange={(v) => setPriority(v || undefined)}
        onAddTodo={() => { setEditTodo(null); setWizardOpen(true); }}
      />
      {isLoading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="rectangular" height={52} />
          ))}
        </Box>
      ) : rows.length === 0 ? (
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">No todos yet.</Typography>
          <Button variant="outlined" sx={{ mt: 1 }} onClick={() => setWizardOpen(true)}>
            Create your first todo
          </Button>
        </Box>
      ) : (
        <DataGrid
          getRowId={(row) => row.id}
          rows={rows}
          columns={columns}
          rowCount={totalRows}
          paginationMode="server"
          paginationModel={{ page, pageSize }}
          onPaginationModelChange={(model) => {
            setPage(model.page);
            setPageSize(model.pageSize);
          }}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
          sortingMode="server"
          sortModel={sortModel}
          onSortModelChange={(model) => setSortModel(model)}
          loading={isLoading}
          disableRowSelectionOnClick
          autoHeight
        />
      )}
      <TodoWizard
        open={wizardOpen}
        onClose={() => { setWizardOpen(false); setEditTodo(null); }}
        onSuccess={() => refetch()}
        editTodo={editTodo}
      />
    </Box>
  );
}
