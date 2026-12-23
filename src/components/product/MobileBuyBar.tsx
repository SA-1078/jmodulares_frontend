import { Box, Button, Paper, Typography } from '@mui/material';
import { useBottomBarSpace } from '../../hooks/useBottomBarSpace';

const BAR_HEIGHT = 72;

interface Props {
  visible: boolean;
  total: number;
  qty: number;
  disabled: boolean;
  onAddToCart: () => void;
}

/** Barra de compra fija en móvil cuando el botón principal no se ve. */
export function MobileBuyBar({
  visible,
  total,
  qty,
  disabled,
  onAddToCart,
}: Props) {
  useBottomBarSpace(visible, BAR_HEIGHT);

  if (!visible) return null;

  return (
    <Paper
      square
      elevation={8}
      sx={{
        display: { xs: 'flex', md: 'none' },
        position: 'fixed',
        insetInline: 0,
        bottom: 0,
        zIndex: 1100,
        height: BAR_HEIGHT,
        px: 2,
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      <Box>
        <Typography fontWeight={800} lineHeight={1.2}>
          ${total.toFixed(2)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {qty} {qty === 1 ? 'unidad' : 'unidades'} + IVA
        </Typography>
      </Box>
      <Button
        variant="contained"
        color="secondary"
        disabled={disabled}
        onClick={onAddToCart}
      >
        {disabled ? 'Agotado' : 'Agregar al carrito'}
      </Button>
    </Paper>
  );
}
