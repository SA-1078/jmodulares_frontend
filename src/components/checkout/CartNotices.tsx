import { Alert } from '@mui/material';
import { useCart } from '../../context/CartContext';

/** Cambios de precio o stock desde que se armó el carrito. */
export function CartNotices() {
  const { notices, dismissNotices } = useCart();
  if (notices.length === 0) return null;
  return (
    <Alert
      severity="warning"
      closeText="Cerrar"
      onClose={dismissNotices}
      sx={{ mb: 3 }}
    >
      Tu carrito cambió. Revisa el total antes de confirmar.
      {notices.map((notice) => (
        <div key={notice}>• {notice}</div>
      ))}
    </Alert>
  );
}
