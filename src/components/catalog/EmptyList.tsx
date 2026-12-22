import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export function EmptyList({ title, text }: { title: string; text: string }) {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {text}
      </Typography>
      <Button
        component={RouterLink}
        to="/tienda"
        variant="contained"
        color="secondary"
      >
        Ver sillas
      </Button>
    </Box>
  );
}
