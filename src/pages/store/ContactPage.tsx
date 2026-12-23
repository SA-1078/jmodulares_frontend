import { FormEvent, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Grid2 as Grid,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link as RouterLink } from 'react-router-dom';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { PrivacyNotice } from '../../components/legal/PrivacyNotice';
import { SeoHead } from '../../components/seo/SeoHead';
import { useLeadSubmit } from '../../hooks/useLeadSubmit';
import { buildWhatsappLink } from '../../utils/whatsapp';

export function ContactPage() {
  const { config } = useStoreConfig();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [mensaje, setMensaje] = useState('');
  const { sending, done, error, submit } = useLeadSubmit();
  const whatsappHref = buildWhatsappLink(
    config.whatsapp_numero,
    'Hola, tengo una consulta.',
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!(await submit({ nombre, email, telefono, mensaje }))) return;
    setNombre('');
    setEmail('');
    setTelefono('');
    setMensaje('');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <SeoHead
        title="Contacto | JModulares"
        description="Escríbenos o visítanos: te ayudamos a elegir tu silla y resolvemos dudas sobre tu pedido."
      />

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{ mb: 1.5, fontSize: { xs: '2.25rem', md: '3rem' } }}
          >
            Hablemos
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Te ayudamos a elegir tu silla o a resolver una duda sobre tu
            pedido. Quizá ya esté respondida en{' '}
            <Link component={RouterLink} to="/preguntas-frecuentes">
              Preguntas frecuentes
            </Link>
            . ¿Compras para tu empresa?{' '}
            <Link component={RouterLink} to="/empresas">
              Pide una cotización
            </Link>
            .
          </Typography>

          <Paper sx={{ p: 3, bgcolor: 'surface.brand', color: '#FAF5EC' }}>
            <Typography variant="h6" sx={{ mb: 1, color: '#F2B88D' }}>
              Atención directa
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.75 }}>
              Dirección: {config.direccion_local}
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.75 }}>
              Horario: {config.horario_atencion}
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Correo: {config.email_contacto}
            </Typography>
            {whatsappHref && (
              <Button
                variant="contained"
                color="success"
                startIcon={<WhatsAppIcon />}
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                Escribir por WhatsApp
              </Button>
            )}
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Paper variant="outlined" sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 2.5 }}>
              Envíanos un mensaje
            </Typography>
            {done && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Recibimos tu mensaje. Un asesor se comunicará contigo.
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <TextField
                  label="Nombre"
                  slotProps={{ htmlInput: { maxLength: 100 } }}
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField
                    label="Correo electrónico"
                    slotProps={{ htmlInput: { maxLength: 120 } }}
                    type="email"
                    required
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <TextField
                    label="Teléfono / WhatsApp"
                    slotProps={{ htmlInput: { maxLength: 20 } }}
                    required
                    fullWidth
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                  />
                </Stack>
                <TextField
                  label="¿En qué te ayudamos?"
                  multiline
                  rows={4}
                  required
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                />
                <PrivacyNotice purpose="Usaremos tus datos solo para responderte." />
                <Box>
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    disabled={sending}
                  >
                    {sending ? 'Enviando...' : 'Enviar mensaje'}
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
