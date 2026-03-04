import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import { ErrorBoundary, ErrorSnackbar } from '../components';
import { notifyError } from '../api';
import { Routes } from '../routes/routes';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
    mutations: {
      onError: (err) => {
        notifyError(err instanceof Error ? err.message : 'Something went wrong');
      },
    },
  },
});

const theme = createTheme({
  palette: { mode: 'light' },
});

export function AppProviders() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ErrorBoundary>
          <Routes />
          <ErrorSnackbar />
        </ErrorBoundary>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
