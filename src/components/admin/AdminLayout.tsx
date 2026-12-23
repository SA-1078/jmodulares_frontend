import { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ChairOutlinedIcon from '@mui/icons-material/ChairOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import ReviewsOutlinedIcon from '@mui/icons-material/ReviewsOutlined';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import ContactsOutlinedIcon from '@mui/icons-material/ContactsOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import {
  Link as RouterLink,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DISPLAY_FONT } from '../../theme/theme';
import { PageOutlet } from '../layout/PageOutlet';
import { ThemeToggle } from '../layout/ThemeToggle';

const ADMIN_ITEMS = [
  { label: 'Resumen', to: '/admin', icon: <DashboardOutlinedIcon /> },
  { label: 'Categorías', to: '/admin/categorias', icon: <CategoryOutlinedIcon /> },
  { label: 'Sillas y Variantes', to: '/admin/productos', icon: <ChairOutlinedIcon /> },
  { label: 'Inventario', to: '/admin/inventario', icon: <Inventory2OutlinedIcon /> },
  { label: 'Ventas / Pedidos', to: '/admin/pedidos', icon: <ReceiptLongOutlinedIcon /> },
  { label: 'Reseñas', to: '/admin/resenas', icon: <ReviewsOutlinedIcon /> },
  { label: 'Usuarios', to: '/admin/usuarios', icon: <PeopleOutlineIcon /> },
  { label: 'Config., Envíos y Cupones', to: '/admin/configuracion', icon: <SettingsOutlinedIcon /> },
  { label: 'Preguntas frecuentes', to: '/admin/preguntas', icon: <HelpOutlineIcon /> },
  { label: 'Leads CRM', to: '/admin/leads', icon: <ContactsOutlinedIcon /> },
];

export function AdminLayout() {
  const { isAdminOrStaff, loading, user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  if (!isAdminOrStaff) {
    return <Navigate to="/login" replace />;
  }

  const currentSection =
    ADMIN_ITEMS.find((item) => item.to === pathname)?.label || 'Panel Admin';

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Typography variant="h5" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500, mb: 0.5, px: 1 }}>
        JModulares Admin
      </Typography>
      <Stack direction="row" alignItems="center" sx={{ px: 1, mb: 1 }}>
        <Typography variant="caption" sx={{ color: '#F2B88D', flex: 1 }}>
          {user?.nombre} ({user?.rol})
        </Typography>
        <ThemeToggle />
      </Stack>
      <Divider sx={{ borderColor: 'rgba(250,245,236,0.16)', mb: 2 }} />

      <List sx={{ flex: 1, overflowY: 'auto' }}>
        {ADMIN_ITEMS.map((item) => {
          const active = pathname === item.to;
          return (
            <ListItemButton
              key={item.to}
              component={RouterLink}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              sx={{
                borderRadius: 3,
                mb: 0.5,
                bgcolor: active ? '#D96B43' : 'transparent',
                color: '#FAF5EC',
                '&:hover': { bgcolor: active ? '#D96B43' : 'rgba(255,255,255,0.08)' },
              }}
            >
              <ListItemIcon sx={{ color: '#FAF5EC', minWidth: 38 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>

      <Stack spacing={1} sx={{ pt: 1 }}>
        <Button
          component={RouterLink}
          to="/"
          onClick={() => setMobileOpen(false)}
          variant="outlined"
          startIcon={<StorefrontOutlinedIcon />}
          sx={{ color: '#FAF5EC', borderColor: 'rgba(250,245,236,0.35)' }}
        >
          Ver tienda
        </Button>
        <Button
          sx={{ color: '#F2946B' }}
          onClick={() => {
            setMobileOpen(false);
            logout();
            navigate('/');
          }}
        >
          Cerrar sesión
        </Button>
      </Stack>
    </Box>
  );

  const drawerPaperSx = {
    width: 260,
    bgcolor: 'surface.brand',
    color: '#FAF5EC',
    borderRight: 0,
    p: 2,
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        minHeight: '100vh',
        bgcolor: 'background.default',
        overflowX: 'clip',
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        enableColorOnDark
        sx={{
          display: { xs: 'flex', md: 'none' },
          bgcolor: 'surface.brand',
          color: '#FAF5EC',
          borderBottom: '1px solid rgba(250,245,236,0.12)',
        }}
      >
        <Toolbar sx={{ gap: 1 }}>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Abrir menú administrativo"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography
              variant="subtitle1"
              noWrap
              sx={{ fontFamily: DISPLAY_FONT, fontWeight: 600, lineHeight: 1.2 }}
            >
              JModulares Admin
            </Typography>
            <Typography variant="caption" noWrap sx={{ color: '#F2B88D', display: 'block' }}>
              {currentSection}
            </Typography>
          </Box>
          <Button
            component={RouterLink}
            to="/"
            size="small"
            variant="outlined"
            sx={{ color: '#FAF5EC', borderColor: 'rgba(250,245,236,0.35)', flexShrink: 0 }}
          >
            Tienda
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': drawerPaperSx,
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          width: 260,
          flexShrink: 0,
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': drawerPaperSx,
        }}
      >
        {drawerContent}
      </Drawer>

      <Box component="main" sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 } }}>
        <PageOutlet />
      </Box>
    </Box>
  );
}
