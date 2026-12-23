import { Box } from '@mui/material';
import { CompareBar } from '../compare/CompareBar';
import { PageOutlet } from './PageOutlet';
import { ScrollToTop } from './ScrollToTop';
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
        pb: { xs: 'var(--buy-bar-height, 0px)', md: 0 },
      }}
    >
      <ScrollToTop />
      <StoreNavbar />
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        <PageOutlet />
      </Box>
      <Footer />
      <CartDrawer />
      <CompareBar />
      <FloatingWhatsappButton />
    </Box>
  );
}
