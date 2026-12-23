import { Button, IconButton, Paper, Tooltip, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useBottomBarSpace } from '../../hooks/useBottomBarSpace';
import { compareList } from '../../utils/productLists';
import { useStoredIds } from '../../utils/storedList';

const BAR_HEIGHT = 64;
/** Donde se eligen sillas; la ficha ya tiene su propia barra de compra. */
const VISIBLE_ON = ['/', '/tienda', '/favoritos', '/elegir-silla'];

export function CompareBar() {
  const { pathname } = useLocation();
  const count = useStoredIds(compareList).length;
  const visible = count > 0 && VISIBLE_ON.includes(pathname);
  useBottomBarSpace(visible, BAR_HEIGHT);
  if (!visible) return null;

  return (
    <Paper
      role="region"
      aria-label="Comparación"
      elevation={8}
      sx={{
        position: 'fixed',
        zIndex: 1100,
        bottom: { xs: 0, md: 22 },
        left: { xs: 0, md: '50%' },
        right: { xs: 0, md: 'auto' },
        transform: { md: 'translateX(-50%)' },
        height: BAR_HEIGHT,
        px: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        borderRadius: { xs: 0, md: 999 },
      }}
    >
      <Typography
        variant="body2"
        fontWeight={600}
        aria-live="polite"
        sx={{ flex: 1, whiteSpace: 'nowrap', pl: { md: 1 } }}
      >
        {count === 1 ? 'Añade otra silla' : `${count} sillas elegidas`}
      </Typography>
      <Button
        component={RouterLink}
        to="/comparar"
        variant="contained"
        color="secondary"
        size="small"
        disabled={count < 2}
      >
        Comparar
      </Button>
      <Tooltip title="Vaciar comparación">
        <IconButton
          size="small"
          aria-label="Vaciar comparación"
          onClick={() => compareList.replace([])}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Paper>
  );
}
