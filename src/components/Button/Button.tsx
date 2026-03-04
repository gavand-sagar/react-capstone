import type { ButtonProps as MuiButtonProps } from '@mui/material/Button';
import MuiButton from '@mui/material/Button';

export interface ButtonProps extends Omit<MuiButtonProps, 'ref'> {
  /** Optional label for accessibility */
  'aria-label'?: string;
}

export function Button(props: ButtonProps) {
  return <MuiButton {...props} />;
}
