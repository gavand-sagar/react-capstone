import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { TodoTable } from '../components/TodoTable';

export default function TodosPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Todos
      </Typography>
      <TodoTable />
    </Box>
  );
}
