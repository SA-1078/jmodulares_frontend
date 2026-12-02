import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ChairOutlinedIcon from '@mui/icons-material/ChairOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import ReviewsOutlinedIcon from '@mui/icons-material/ReviewsOutlined';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import ContactsOutlinedIcon from '@mui/icons-material/ContactsOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import {
  Link as RouterLink,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DISPLAY_FONT } from '../../theme/theme';

const ADMIN_ITEMS = [
  { label: 'Resumen', to: '/admin', icon: <DashboardOutlinedIcon /> },
  { label: 'Categorías', to: '/admin/categorias', icon: <CategoryOutlinedIcon /> },
  { label: 'Sillas y Variantes', to: '/admin/productos', icon: <ChairOutlinedIcon /> },
  { label: 'Inventario', to: '/admin/inventario', icon: <Inventory2OutlinedIcon /> },
  { label: 'Ventas / Pedidos', to: '/admin/pedidos', icon: <ReceiptLongOutlinedIcon /> },
  { label: 'Reseñas', to: '/admin/resenas', icon: <ReviewsOutlinedIcon /> },
  { label: 'Usuarios', to: '/admin/usuarios', icon: <PeopleOutlineIcon /> },
  { label: 'Config., Envíos y Cupones', to: '/admin/configuracion', icon: <SettingsOutlinedIcon /> },
  { label: 'Leads CRM', to: '/admin/leads', icon: <ContactsOutlinedIcon /> },
];

export function AdminLayout() {
  const { isAdminOrStaff, loading, user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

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

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#FAF5EC' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: 250,
          flexShrink: 0,
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: 250,
            bgcolor: '#2C1A14',
            color: '#FAF5EC',
            borderRight: 0,
            p: 2,
          },
        }}
      >
        <Typography variant="h5" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500, mb: 0.5, px: 1 }}>
          JModulares Admin
        </Typography>
        <Typography variant="caption" sx={{ color: '#F2B88D', px: 1, mb: 2 }}>
          {user?.nombre} ({user?.rol})
        </Typography>
        <Divider sx={{ borderColor: 'rgba(250,245,236,0.16)', mb: 2 }} />

        <List sx={{ flex: 1 }}>
          {ADMIN_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <ListItemButton
                key={item.to}
                component={RouterLink}
                to={item.to}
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

        <Stack spacing={1}>
          <Button
            component={RouterLink}
            to="/"
            variant="outlined"
            startIcon={<StorefrontOutlinedIcon />}
            sx={{ color: '#FAF5EC', borderColor: 'rgba(250,245,236,0.35)' }}
          >
            Ver tienda
          </Button>
          <Button
            color="secondary"
            onClick={() => {
              logout();
              navigate('/');
            }}
          >
            Cerrar sesión
          </Button>
        </Stack>
      </Drawer>

      <Box component="main" sx={{ flex: 1, p: { xs: 2, md: 4 }, overflowX: 'auto' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
