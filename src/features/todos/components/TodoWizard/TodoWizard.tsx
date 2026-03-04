import { useState, useEffect } from 'react';
import { useForm, FormProvider, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import { Button } from '../../../../components';
import Box from '@mui/material/Box';
import { todoWizardSchema, type TodoWizardFormValues } from '../../schemas/todoWizardSchema';
import { TodoWizardStep1 } from './TodoWizardStep1';
import { TodoWizardStep2 } from './TodoWizardStep2';
import { TodoWizardStep3 } from './TodoWizardStep3';
import { useCreateTodo, useUpdateTodo } from '../../hooks';
import type { Todo } from '../../types';

const STEPS = ['Details', 'Priority & Tags', 'Review'];

export interface TodoWizardProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  editTodo?: Todo | null;
}

export function TodoWizard({ open, onClose, onSuccess, editTodo }: TodoWizardProps) {
  const [activeStep, setActiveStep] = useState(0);
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const isEdit = Boolean(editTodo?.id);

  const methods = useForm<TodoWizardFormValues>({
    resolver: zodResolver(todoWizardSchema) as Resolver<TodoWizardFormValues>,
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
      dueDate: undefined,
      tags: [],
    },
  });

  useEffect(() => {
    if (open) {
      methods.reset({
        title: editTodo?.title ?? '',
        description: editTodo?.description ?? '',
        priority: editTodo?.priority ?? 'medium',
        dueDate: editTodo?.dueDate ?? undefined,
        tags: editTodo?.tags ?? [],
      });
      setActiveStep(0);
    }
  }, [open, editTodo, methods]);

  const handleNext = async () => {
    const valid = await methods.trigger(
      activeStep === 0 ? (['title', 'description'] as const) : activeStep === 1 ? (['priority', 'dueDate', 'tags'] as const) : undefined
    );
    if (valid) setActiveStep((s) => s + 1);
  };

  const handleBack = () => setActiveStep((s) => s - 1);

  const handleSubmit = methods.handleSubmit(async (values) => {
    try {
      if (isEdit && editTodo) {
        await updateTodo.mutateAsync({
          id: editTodo.id,
          title: values.title,
          description: values.description ?? '',
          priority: values.priority ?? 'medium',
          dueDate: values.dueDate ?? null,
          tags: values.tags ?? [],
        });
      } else {
        await createTodo.mutateAsync({
          title: values.title,
          description: values.description ?? '',
          priority: values.priority ?? 'medium',
          dueDate: values.dueDate ?? null,
          tags: values.tags ?? [],
          completed: false,
        });
      }
      onSuccess?.();
      onClose();
      methods.reset();
      setActiveStep(0);
    } catch {
      // Error shown by mutation / global handler
    }
  });

  const handleClose = () => {
    onClose();
    setActiveStep(0);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isEdit ? 'Edit Todo' : 'New Todo'}</DialogTitle>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
              {STEPS.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            <Box sx={{ minHeight: 120 }}>
              {activeStep === 0 && <TodoWizardStep1 />}
              {activeStep === 1 && <TodoWizardStep2 />}
              {activeStep === 2 && <TodoWizardStep3 />}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Box sx={{ flex: 1 }} />
            {activeStep > 0 && <Button onClick={handleBack}>Back</Button>}
            {activeStep < STEPS.length - 1 ? (
              <Button variant="contained" onClick={handleNext}>
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                variant="contained"
                disabled={createTodo.isPending || updateTodo.isPending}
              >
                {isEdit ? 'Save' : 'Create'}
              </Button>
            )}
          </DialogActions>
        </form>
      </FormProvider>
    </Dialog>
  );
}
