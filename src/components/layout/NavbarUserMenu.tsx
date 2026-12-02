import { useState } from 'react';
import {
  Avatar,
  Box,
  Chip,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover,
  Stack,
  Typography,
} from '@mui/material';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../types/models';

interface NavbarUserMenuProps {
  user: User;
  isAdminOrStaff: boolean;
  cartCount: number;
  onOpenCart: () => void;
  onLogout: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function NavbarUserMenu({
  user,
  isAdminOrStaff,
  cartCount,
  onOpenCart,
  onLogout,
}: NavbarUserMenuProps) {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);
  const close = () => setAnchorEl(null);

  const goTo = (path: string) => {
    close();
    navigate(path);
  };

  return (
    <>
      <IconButton
        onClick={(e) => setAnchorEl(e.currentTarget)}
        aria-label="Abrir menú de usuario"
        sx={{ p: 0.3 }}
      >
        <Avatar
          sx={{
            width: 36,
            height: 36,
            bgcolor: '#D96B43',
            color: '#FAF5EC',
            fontSize: '0.85rem',
            fontWeight: 700,
            border: open
              ? '2px solid #F3C8A8'
              : '2px solid rgba(250, 245, 236, 0.35)',
            transition: 'border-color 0.2s ease',
          }}
        >
          {getInitials(user.nombre)}
        </Avatar>
      </IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              mt: 1.5,
              width: 288,
              overflow: 'visible',
              bgcolor: '#352019',
              color: '#FAF5EC',
              border: '1px solid rgba(250, 245, 236, 0.14)',
              borderRadius: '14px',
              boxShadow: '0 20px 46px rgba(15, 7, 4, 0.48)',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -6,
                right: 16,
                width: 12,
                height: 12,
                bgcolor: '#352019',
                borderLeft: '1px solid rgba(250, 245, 236, 0.14)',
                borderTop: '1px solid rgba(250, 245, 236, 0.14)',
                transform: 'rotate(45deg)',
              },
            },
          },
        }}
      >
        <Box sx={{ p: 2.25 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              sx={{
                width: 42,
                height: 42,
                bgcolor: '#D96B43',
                color: '#FAF5EC',
                fontWeight: 700,
                fontSize: '0.95rem',
                border: '2px solid rgba(250, 245, 236, 0.25)',
              }}
            >
              {getInitials(user.nombre)}
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" fontWeight={700} noWrap>
                {user.nombre}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: 'rgba(250, 245, 236, 0.68)', display: 'block' }}
                noWrap
              >
                {user.email}
              </Typography>
              <Chip
                size="small"
                label={
                  user.rol === 'admin'
                    ? 'Administrador'
                    : user.rol === 'empleado'
                      ? 'Staff'
                      : 'Cliente'
                }
                sx={{
                  mt: 0.6,
                  height: 20,
                  fontSize: '0.68rem',
                  bgcolor: 'rgba(227, 180, 111, 0.18)',
                  color: '#E3B46F',
                }}
              />
            </Box>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: 'rgba(250, 245, 236, 0.1)' }} />

        <List sx={{ py: 0.75 }}>
          {isAdminOrStaff && (
            <ListItemButton
              onClick={() => goTo('/admin')}
              sx={{
                px: 2.25,
                py: 1.1,
                '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.08)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: '#E3B46F' }}>
                <AdminPanelSettingsOutlinedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Panel Administrativo"
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600, color: '#E3B46F' }}
              />
            </ListItemButton>
          )}

          <ListItemButton
            onClick={() => goTo('/mi-cuenta')}
            sx={{
              px: 2.25,
              py: 1.1,
              '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.08)' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'rgba(250, 245, 236, 0.85)' }}>
              <PersonOutlineOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Mi cuenta"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => goTo('/mis-pedidos')}
            sx={{
              px: 2.25,
              py: 1.1,
              '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.08)' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'rgba(250, 245, 236, 0.85)' }}>
              <ReceiptLongOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Mis pedidos"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => {
              close();
              onOpenCart();
            }}
            sx={{
              px: 2.25,
              py: 1.1,
              '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.08)' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'rgba(250, 245, 236, 0.85)' }}>
              <ShoppingCartOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Mi carrito"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
            <Typography
              variant="caption"
              sx={{ color: '#F3C8A8', fontWeight: 700 }}
            >
              {cartCount}
            </Typography>
          </ListItemButton>

          <ListItemButton
            onClick={() => goTo('/rastrear')}
            sx={{
              px: 2.25,
              py: 1.1,
              '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.08)' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'rgba(250, 245, 236, 0.85)' }}>
              <LocalShippingOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Rastrear pedido"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => goTo('/contacto')}
            sx={{
              px: 2.25,
              py: 1.1,
              '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.08)' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'rgba(250, 245, 236, 0.85)' }}>
              <BusinessCenterOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Cotización empresas"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItemButton>
        </List>

        <Divider sx={{ borderColor: 'rgba(250, 245, 236, 0.1)' }} />

        <List sx={{ py: 0.75 }}>
          <ListItemButton
            onClick={() => {
              close();
              onLogout();
              navigate('/');
            }}
            sx={{
              px: 2.25,
              py: 1.1,
              '&:hover': { bgcolor: 'rgba(217, 107, 67, 0.16)' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: '#F2946B' }}>
              <LogoutOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Cerrar sesión"
              primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }}
            />
          </ListItemButton>
        </List>
      </Popover>
    </>
  );
}
