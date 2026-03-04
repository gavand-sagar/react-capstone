import { useFormContext } from 'react-hook-form';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { Input } from '../../../../components';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import type { TodoWizardFormValues } from '../../schemas/todoWizardSchema';
import type { TodoPriority } from '../../types';

const PRIORITIES: { value: TodoPriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

const SUGGESTED_TAGS = ['work', 'personal', 'urgent', 'shopping'];

export function TodoWizardStep2() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<TodoWizardFormValues>();

  const tags = watch('tags') ?? [];
  const priority = watch('priority');

  const handleTagToggle = (tag: string) => {
    const next = tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag];
    setValue('tags', next);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <FormControl fullWidth>
        <InputLabel id="wizard-priority">Priority</InputLabel>
        <Select
          labelId="wizard-priority"
          label="Priority"
          value={priority ?? 'medium'}
          onChange={(e) => setValue('priority', e.target.value as TodoPriority)}
        >
          {PRIORITIES.map((p) => (
            <MenuItem key={p.value} value={p.value}>
              {p.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Input
        label="Due Date"
        type="date"
        InputLabelProps={{ shrink: true }}
        error={Boolean(errors.dueDate)}
        helperText={errors.dueDate?.message}
        {...register('dueDate')}
        fullWidth
      />
      <Box>
        <InputLabel sx={{ mb: 0.5, display: 'block' }}>Tags</InputLabel>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {SUGGESTED_TAGS.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              onClick={() => handleTagToggle(tag)}
              color={tags.includes(tag) ? 'primary' : 'default'}
              variant={tags.includes(tag) ? 'filled' : 'outlined'}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
