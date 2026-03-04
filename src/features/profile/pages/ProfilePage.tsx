import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useAuth } from '../../auth';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>
      <Typography color="text.secondary">Email: {user?.email}</Typography>
      {user?.name && (
        <Typography color="text.secondary">Name: {user.name}</Typography>
      )}
    </Box>
  );
}
