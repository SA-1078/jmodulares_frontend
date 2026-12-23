import { Box, Button, Container, Stack, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export function BusinessHero({ whatsappHref }: { whatsappHref: string | null }) {
  return (
    <Box sx={{ bgcolor: 'surface.brand', color: '#FAF5EC', py: { xs: 5, md: 8 } }}>
      <Container maxWidth="lg">
        <Typography
          variant="h1"
          sx={{ fontSize: { xs: '2.25rem', md: '3.5rem' }, maxWidth: 720 }}
        >
          Equipa tu oficina con precio por cantidad
        </Typography>
        <Typography
          sx={{
            mt: 2,
            mb: 3.5,
            maxWidth: 560,
            fontSize: '1.1rem',
            color: 'rgba(250, 245, 236, 0.85)',
          }}
        >
          Cuéntanos cuántas sillas necesitas y dónde. Te enviamos una cotización
          con el precio por volumen y la entrega.
        </Typography>
        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
          <Button
            href="#cotizar"
            variant="contained"
            color="secondary"
            size="large"
          >
            Pedir cotización
          </Button>
          {whatsappHref && (
            <Button
              variant="outlined"
              size="large"
              startIcon={<WhatsAppIcon />}
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              sx={{ color: '#FAF5EC', borderColor: 'rgba(250, 245, 236, 0.5)' }}
            >
              Hablar por WhatsApp
            </Button>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
