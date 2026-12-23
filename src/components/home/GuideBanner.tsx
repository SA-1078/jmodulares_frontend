import { Button, Container, Paper, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export function GuideBanner() {
  return (
    <Container maxWidth="lg" sx={{ mb: { xs: 6, md: 8 } }}>
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 3, md: 4 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2.5,
        }}
      >
        <div>
          <Typography variant="h4" component="h2">
            ¿No sabes qué silla necesitas?
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Responde unas preguntas y te mostramos las que van contigo.
          </Typography>
        </div>
        <Button
          component={RouterLink}
          to="/elegir-silla"
          variant="contained"
          color="secondary"
          size="large"
          sx={{ flexShrink: 0 }}
        >
          Encontrar mi silla
        </Button>
      </Paper>
    </Container>
  );
}
