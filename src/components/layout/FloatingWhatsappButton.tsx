import { Box, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useStoreConfig } from '../../context/StoreConfigContext';

export function FloatingWhatsappButton() {
  const { config } = useStoreConfig();
  const cleanPhone = (config.whatsapp_numero || '').replace(/\D/g, '');
  if (!cleanPhone) {
    return null;
  }

  const text = encodeURIComponent(
    `Hola ${config.nombre_tienda || 'JModulares'}, necesito asesoría para elegir una silla.`,
  );

  return (
    <Button
      href={`https://wa.me/${cleanPhone}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      variant="contained"
      aria-label="Escríbenos por WhatsApp"
      sx={{
        position: 'fixed',
        bottom: {
          xs: 'calc(16px + var(--buy-bar-height, 0px))',
          sm: 'calc(22px + var(--buy-bar-height, 0px))',
          md: 22,
        },
        right: { xs: 16, sm: 22 },
        zIndex: 1200,
        bgcolor: '#2C1A14',
        color: '#FAF5EC',
        minWidth: { xs: 52, sm: 'auto' },
        width: { xs: 52, sm: 'auto' },
        height: { xs: 52, sm: 'auto' },
        borderRadius: { xs: '50%', sm: 999 },
        px: { xs: 0, sm: 2.5 },
        py: { xs: 0, sm: 1.25 },
        gap: { xs: 0, sm: 1 },
        boxShadow: '0 10px 28px rgba(44, 26, 20, 0.28)',
        '&:hover': { bgcolor: '#25A35A', color: '#FFFFFF' },
      }}
    >
      <WhatsAppIcon />
      <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
        Escríbenos por WhatsApp
      </Box>
    </Button>
  );
}
