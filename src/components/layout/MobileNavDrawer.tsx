import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { DISPLAY_FONT } from '../../theme/theme';
import type { User } from '../../types/models';

interface Props {
  open: boolean;
  storeName: string;
  links: Array<{ label: string; to: string }>;
  user: User | null;
  isAdminOrStaff: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export function MobileNavDrawer({
  open,
  storeName,
  links,
  user,
  isAdminOrStaff,
  onClose,
  onLogout,
}: Props) {
  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
    >
      <Box
        sx={{
          width: 265,
          p: 2.5,
          bgcolor: 'surface.brand',
          color: '#FAF5EC',
          height: '100%',
        }}
      >
        <Typography
          variant="h6"
          sx={{ mb: 2, fontFamily: DISPLAY_FONT, letterSpacing: '0.06em' }}
        >
          {storeName}
        </Typography>
        <List>
          {[
            ...links,
            { label: 'Comparar sillas', to: '/comparar' },
            ...(user
              ? [
                  { label: 'Favoritos', to: '/favoritos' },
                  { label: 'Mi cuenta', to: '/mi-cuenta' },
                  { label: 'Mis pedidos', to: '/mis-pedidos' },
                  { label: 'Rastrear pedido', to: '/rastrear' },
                ]
              : [
                  { label: 'Iniciar sesión', to: '/login' },
                  { label: 'Registrarse', to: '/login?modo=registro' },
                ]),
            ...(isAdminOrStaff ? [{ label: 'Panel Admin', to: '/admin' }] : []),
          ].map((item) => (
            <ListItemButton
              key={item.to}
              component={RouterLink}
              to={item.to}
              onClick={onClose}
              sx={{ borderRadius: 2 }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
          {user && (
            <ListItemButton
              onClick={() => {
                onClose();
                onLogout();
              }}
              sx={{ borderRadius: 2, color: '#F2946B' }}
            >
              <ListItemText primary="Cerrar sesión" />
            </ListItemButton>
          )}
        </List>
      </Box>
    </Drawer>
  );
}
