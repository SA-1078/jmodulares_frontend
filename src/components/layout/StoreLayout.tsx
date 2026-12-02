import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { StoreNavbar } from './StoreNavbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { FloatingWhatsappButton } from './FloatingWhatsappButton';

export function StoreLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'clip',
      }}
    >
      <StoreNavbar />
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        <Outlet />
      </Box>
      <Footer />
      <CartDrawer />
      <FloatingWhatsappButton />
    </Box>
  );
}
