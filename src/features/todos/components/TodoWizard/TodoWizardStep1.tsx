import { useFormContext } from 'react-hook-form';
import { Input } from '../../../../components';
import Box from '@mui/material/Box';
import type { TodoWizardFormValues } from '../../schemas/todoWizardSchema';

export function TodoWizardStep1() {
  const {
    register,
    formState: { errors },
  } = useFormContext<TodoWizardFormValues>();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Input
        label="Title"
        required
        error={Boolean(errors.title)}
        helperText={errors.title?.message}
        {...register('title')}
        fullWidth
      />
      <Input
        label="Description"
        multiline
        rows={3}
        error={Boolean(errors.description)}
        helperText={errors.description?.message}
        {...register('description')}
        fullWidth
      />
    </Box>
  );
}
