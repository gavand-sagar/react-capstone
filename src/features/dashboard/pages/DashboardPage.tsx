import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useAuth } from '../../auth';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography color="text.secondary">
        Welcome, {user?.name ?? user?.email ?? 'User'}.
      </Typography>
    </Box>
  );
}
