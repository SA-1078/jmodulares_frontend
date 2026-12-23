import { Stack } from '@mui/material';
import { FloatingWhatsappButton } from './FloatingWhatsappButton';
import { ThemeToggle } from './ThemeToggle';

/** Botones fijos de la esquina: el tema va encima de WhatsApp. */
export function FloatingActions() {
  return (
    <Stack
      spacing={1.25}
      sx={{
        position: 'fixed',
        bottom: {
          xs: 'calc(16px + var(--buy-bar-height, 0px))',
          sm: 'calc(22px + var(--buy-bar-height, 0px))',
          md: 22,
        },
        right: { xs: 16, sm: 22 },
        zIndex: 1200,
        alignItems: 'flex-end',
        // El hueco junto al botón pequeño no debe tapar los clics de la página.
        pointerEvents: 'none',
        '& > *': { pointerEvents: 'auto' },
      }}
    >
      <ThemeToggle
        sx={{
          width: { xs: 52, sm: 46 },
          height: { xs: 52, sm: 46 },
          bgcolor: 'surface.brand',
          border: '1px solid rgba(250, 245, 236, 0.16)',
          boxShadow: '0 10px 28px rgba(44, 26, 20, 0.28)',
          '&:hover': { bgcolor: '#4B3229' },
        }}
      />
      <FloatingWhatsappButton />
    </Stack>
  );
}
