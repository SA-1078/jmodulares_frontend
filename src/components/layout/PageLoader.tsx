import { Box, CircularProgress } from '@mui/material';

export function PageLoader() {
  return (
    <Box sx={{ minHeight: '80vh', display: 'grid', placeItems: 'center' }}>
      <CircularProgress color="secondary" aria-label="Cargando página" />
    </Box>
  );
}
