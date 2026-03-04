import { z } from 'zod';

export const todoWizardSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().max(2000).default(''),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  dueDate: z.string().nullable().optional(),
  tags: z.array(z.string()).default([]),
});

export type TodoWizardFormValues = z.infer<typeof todoWizardSchema>;

const step1Schema = todoWizardSchema.pick({ title: true, description: true });
const step2Schema = todoWizardSchema.pick({ priority: true, dueDate: true, tags: true });

export const todoWizardStepSchemas = {
  step1: step1Schema,
  step2: step2Schema,
  full: todoWizardSchema,
} as const;
