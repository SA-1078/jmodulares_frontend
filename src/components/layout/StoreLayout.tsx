import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { StoreNavbar } from './StoreNavbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { FloatingWhatsappButton } from './FloatingWhatsappButton';

export function StoreLayout() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <StoreNavbar />
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Footer />
      <CartDrawer />
      <FloatingWhatsappButton />
    </Box>
  );
}
