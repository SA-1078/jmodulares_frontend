import type { ReactNode } from 'react';
import { Box, Button, Drawer, IconButton, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface Props {
  open: boolean;
  resultCount: number;
  loading: boolean;
  onClose: () => void;
  onClear: () => void;
  children: ReactNode;
}

export function CatalogFiltersDrawer({
  open,
  resultCount,
  loading,
  onClose,
  onClear,
  children,
}: Props) {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      sx={{ display: { md: 'none' } }}
      slotProps={{
        paper: {
          role: 'dialog',
          'aria-label': 'Filtros',
          sx: { maxHeight: '85dvh', borderRadius: '24px 24px 0 0' },
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ px: 2.5, pt: 2, pb: 1 }}
      >
        <Typography variant="h6">Filtros</Typography>
        <IconButton aria-label="Cerrar filtros" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Stack>
      <Box sx={{ px: 2.5, py: 1, overflowY: 'auto' }}>{children}</Box>
      <Stack
        direction="row"
        spacing={1.5}
        sx={{ p: 2, borderTop: '1px solid var(--mui-palette-divider)' }}
      >
        <Button variant="outlined" onClick={onClear}>
          Limpiar
        </Button>
        <Button
          fullWidth
          variant="contained"
          color="secondary"
          onClick={onClose}
        >
          {loading
            ? 'Buscando...'
            : `Ver ${resultCount} ${resultCount === 1 ? 'silla' : 'sillas'}`}
        </Button>
      </Stack>
    </Drawer>
  );
}
