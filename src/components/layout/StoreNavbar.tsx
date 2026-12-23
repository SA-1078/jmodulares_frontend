import { useState } from 'react';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  IconButton,
  Link,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { DISPLAY_FONT } from '../../theme/theme';
import { useFavorites } from '../../hooks/useFavorites';
import { FavoritesLink } from './FavoritesLink';
import { MobileNavDrawer } from './MobileNavDrawer';
import { NavbarUserMenu } from './NavbarUserMenu';
import { PromoBanner } from './PromoBanner';

const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Tienda', to: '/tienda' },
  { label: 'Elige tu silla', to: '/elegir-silla' },
  { label: 'Empresas', to: '/empresas' },
  { label: 'Contacto', to: '/contacto' },
];

export function StoreNavbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { totalItems, setDrawerOpen } = useCart();
  const { user, isAdminOrStaff, logout } = useAuth();
  const favorites = useFavorites();
  const { config } = useStoreConfig();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        enableColorOnDark
        sx={{
          bgcolor: 'surface.brand',
          color: '#FAF5EC',
          borderBottom: '1px solid rgba(250, 245, 236, 0.12)',
          boxShadow: '0 4px 20px rgba(27, 15, 11, 0.16)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 0.75 }}>
            <Stack direction="row" alignItems="center" spacing={1.2}>
              <IconButton
                sx={{ display: { md: 'none' }, color: '#FAF5EC' }}
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menú"
              >
                <MenuIcon />
              </IconButton>
              <Typography
                component={RouterLink}
                to="/"
                variant="h5"
                sx={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 500,
                  color: '#FAF5EC',
                  textDecoration: 'none',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontSize: { xs: '1.1rem', sm: '1.35rem' },
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 8,
                    height: 8,
                    bgcolor: '#D96B43',
                    transform: 'rotate(45deg)',
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                {config.nombre_tienda || 'JModulares'}
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={1.25}
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              {NAV_LINKS.map((item) => {
                const active = pathname === item.to;
                return (
                  <Button
                    key={item.to}
                    component={RouterLink}
                    to={item.to}
                    sx={{
                      color: active ? '#FFFFFF' : 'rgba(250, 245, 236, 0.82)',
                      fontWeight: active ? 600 : 500,
                      px: 1.5,
                      py: 0.6,
                      borderBottom: active
                        ? '2px solid #E98B68'
                        : '2px solid transparent',
                      borderRadius: 0,
                      '&:hover': {
                        color: '#FFFFFF',
                        bgcolor: 'rgba(250, 245, 236, 0.06)',
                        boxShadow: 'none',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1.5}>
              {favorites && <FavoritesLink list={favorites} />}
              <IconButton
                onClick={() => setDrawerOpen(true)}
                aria-label="Abrir carrito"
                sx={{
                  color: '#FAF5EC',
                  '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.1)' },
                }}
              >
                <Badge badgeContent={totalItems} color="secondary">
                  <ShoppingCartOutlinedIcon />
                </Badge>
              </IconButton>

              {user ? (
                <NavbarUserMenu
                  user={user}
                  isAdminOrStaff={isAdminOrStaff}
                  cartCount={totalItems}
                  onOpenCart={() => setDrawerOpen(true)}
                  onLogout={logout}
                />
              ) : (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <IconButton
                    component={RouterLink}
                    to="/login"
                    aria-label="Iniciar sesión"
                    sx={{
                      display: { xs: 'inline-flex', sm: 'none' },
                      color: '#FAF5EC',
                      '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.1)' },
                    }}
                  >
                    <PersonOutlineOutlinedIcon />
                  </IconButton>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{ display: { xs: 'none', sm: 'flex' } }}
                  >
                    <PersonOutlineOutlinedIcon sx={{ color: '#FAF5EC', fontSize: 22 }} />
                    <Link
                      component={RouterLink}
                      to="/login"
                      underline="hover"
                      sx={{
                        color: '#FAF5EC',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        '&:hover': { color: '#F3C8A8' },
                      }}
                    >
                      Iniciar sesión
                    </Link>
                    <Typography
                      component="span"
                      sx={{ color: 'rgba(250, 245, 236, 0.45)', userSelect: 'none' }}
                    >
                      |
                    </Typography>
                    <Link
                      component={RouterLink}
                      to="/login?modo=registro"
                      underline="hover"
                      sx={{
                        color: '#FAF5EC',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        '&:hover': { color: '#F3C8A8' },
                      }}
                    >
                      Registrarse
                    </Link>
                  </Stack>
                </Stack>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {config.cintillo_superior && (
        <PromoBanner text={config.cintillo_superior} />
      )}

      <MobileNavDrawer
        open={mobileOpen}
        storeName={config.nombre_tienda || 'JModulares'}
        links={NAV_LINKS}
        user={user}
        isAdminOrStaff={isAdminOrStaff}
        onClose={() => setMobileOpen(false)}
        onLogout={() => {
          logout();
          navigate('/');
        }}
      />
    </>
  );
}
