import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button, Card } from '@mui/material';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'center' }}>
          <Card sx={{ p: 3, maxWidth: 480 }}>
            <Typography variant="h6" color="error" gutterBottom>
              Something went wrong
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {this.state.error.message}
            </Typography>
            <Button variant="contained" onClick={this.handleRetry}>
              Retry
            </Button>
          </Card>
        </Box>
      );
    }
    return this.props.children;
  }
}
