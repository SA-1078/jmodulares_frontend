import { Button } from '@mui/material';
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
      startIcon={<WhatsAppIcon />}
      sx={{
        position: 'fixed',
        bottom: 22,
        right: 22,
        zIndex: 1200,
        bgcolor: '#2C1A14',
        color: '#FAF5EC',
        px: 2.5,
        py: 1.25,
        boxShadow: '0 10px 28px rgba(44, 26, 20, 0.28)',
        '&:hover': { bgcolor: '#25A35A', color: '#FFFFFF' },
      }}
    >
      Escríbenos por WhatsApp
    </Button>
  );
}
