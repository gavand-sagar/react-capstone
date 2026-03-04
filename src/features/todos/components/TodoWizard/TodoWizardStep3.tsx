import { useFormContext } from 'react-hook-form';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import type { TodoWizardFormValues } from '../../schemas/todoWizardSchema';
import { format } from 'date-fns';

export function TodoWizardStep3() {
  const { watch } = useFormContext<TodoWizardFormValues>();
  const values = watch();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Typography variant="subtitle2" color="text.secondary">
        Title
      </Typography>
      <Typography variant="body1">{values.title}</Typography>
      <Typography variant="subtitle2" color="text.secondary">
        Description
      </Typography>
      <Typography variant="body1">{values.description || '—'}</Typography>
      <Typography variant="subtitle2" color="text.secondary">
        Priority
      </Typography>
      <Typography variant="body1">{values.priority ?? 'medium'}</Typography>
      <Typography variant="subtitle2" color="text.secondary">
        Due Date
      </Typography>
      <Typography variant="body1">
        {values.dueDate ? format(new Date(values.dueDate), 'PPP') : '—'}
      </Typography>
      <Typography variant="subtitle2" color="text.secondary">
        Tags
      </Typography>
      <Typography variant="body1">
        {values.tags?.length ? values.tags.join(', ') : '—'}
      </Typography>
    </Box>
  );
}
