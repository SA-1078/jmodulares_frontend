import type { ReactNode } from 'react';
import { Box, Grid2 as Grid, Typography } from '@mui/material';

interface Props {
  title: string;
  hint?: string;
  children: ReactNode;
}

export function ProductFormSection({ title, hint, children }: Props) {
  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="subtitle1" fontWeight={700}>
        {title}
      </Typography>
      {hint && (
        <Typography variant="body2" color="text.secondary">
          {hint}
        </Typography>
      )}
      <Grid container spacing={2} sx={{ mt: 1 }}>
        {children}
      </Grid>
    </Box>
  );
}
