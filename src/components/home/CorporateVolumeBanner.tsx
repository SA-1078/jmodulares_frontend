import { Box, Button, Container, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import { DISPLAY_FONT } from '../../theme/theme';

export function CorporateVolumeBanner() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box
        sx={{
          bgcolor: '#233D7B',
          color: '#FAF5EC',
          borderRadius: 99,
          px: { xs: 3, md: 5 },
          py: 2.5,
          textAlign: 'center',
          boxShadow: '0 12px 28px rgba(35, 61, 123, 0.22)',
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems="center"
          justifyContent="center"
        >
          <Typography variant="h6" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}>
            ¿Compras 10 o más sillas para tu oficina?
          </Typography>
          <Button
            component={RouterLink}
            to="/contacto"
            variant="contained"
            color="secondary"
            endIcon={<ArrowForwardIcon />}
          >
            Cotiza descuento corporativo
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
