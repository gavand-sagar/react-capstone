import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import type { ApiError } from '../../api';

export interface ErrorMessageProps {
  error: Error | ApiError | string;
  onRetry?: () => void;
}

export function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  const message = typeof error === 'string' ? error : error.message;
  return (
    <Box sx={{ p: 2, textAlign: 'center' }}>
      <Typography color="error">{message}</Typography>
      {onRetry && (
        <Typography
          component="button"
          type="button"
          onClick={onRetry}
          sx={{ mt: 1, cursor: 'pointer', textDecoration: 'underline' }}
        >
          Retry
        </Typography>
      )}
    </Box>
  );
}
