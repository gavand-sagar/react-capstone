import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { Button } from '../../../components';
import type { TodoPriority } from '../types';

export interface TodoTableToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  priorityFilter: TodoPriority | '';
  onPriorityFilterChange: (value: TodoPriority | '') => void;
  onAddTodo: () => void;
}

export function TodoTableToolbar({
  search,
  onSearchChange,
  priorityFilter,
  onPriorityFilterChange,
  onAddTodo,
}: TodoTableToolbarProps) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2, alignItems: 'center' }}>
      <TextField
        size="small"
        placeholder="Search todos…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">🔍</InputAdornment>
          ),
        }}
        sx={{ minWidth: 200 }}
      />
      <FormControl size="small" sx={{ minWidth: 120 }}>
        <InputLabel id="filter-priority">Priority</InputLabel>
        <Select
          labelId="filter-priority"
          label="Priority"
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange((e.target.value as TodoPriority | '') || '')}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="low">Low</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="high">High</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained" onClick={onAddTodo}>
        Add Todo
      </Button>
    </Box>
  );
}
