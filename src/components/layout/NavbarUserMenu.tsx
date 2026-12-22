import { useState } from 'react';
import {
  Avatar,
  Box,
  Chip,
  Divider,
  IconButton,
  List,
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
import { UserMenuItem } from './UserMenuItem';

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
            <UserMenuItem
              icon={<AdminPanelSettingsOutlinedIcon fontSize="small" />}
              label="Panel Administrativo"
              iconColor="#E3B46F"
              textColor="#E3B46F"
              bold
              onClick={() => goTo('/admin')}
            />
          )}
          <UserMenuItem
            icon={<PersonOutlineOutlinedIcon fontSize="small" />}
            label="Mi cuenta"
            onClick={() => goTo('/mi-cuenta')}
          />
          <UserMenuItem
            icon={<ReceiptLongOutlinedIcon fontSize="small" />}
            label="Mis pedidos"
            onClick={() => goTo('/mis-pedidos')}
          />
          <UserMenuItem
            icon={<ShoppingCartOutlinedIcon fontSize="small" />}
            label="Mi carrito"
            onClick={() => {
              close();
              onOpenCart();
            }}
          >
            <Typography
              variant="caption"
              sx={{ color: '#F3C8A8', fontWeight: 700 }}
            >
              {cartCount}
            </Typography>
          </UserMenuItem>
          <UserMenuItem
            icon={<LocalShippingOutlinedIcon fontSize="small" />}
            label="Rastrear pedido"
            onClick={() => goTo('/rastrear')}
          />
          <UserMenuItem
            icon={<BusinessCenterOutlinedIcon fontSize="small" />}
            label="Cotización empresas"
            onClick={() => goTo('/empresas')}
          />
        </List>

        <Divider sx={{ borderColor: 'rgba(250, 245, 236, 0.1)' }} />

        <List sx={{ py: 0.75 }}>
          <UserMenuItem
            icon={<LogoutOutlinedIcon fontSize="small" />}
            label="Cerrar sesión"
            iconColor="#F2946B"
            hoverColor="rgba(217, 107, 67, 0.16)"
            bold
            onClick={() => {
              close();
              onLogout();
              navigate('/');
            }}
          />
        </List>
      </Popover>
    </>
  );
}
