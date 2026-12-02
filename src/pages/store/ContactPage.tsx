import { FormEvent, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Grid2 as Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { createLeadApi } from '../../api/admin.api';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { SeoHead } from '../../components/seo/SeoHead';

export function ContactPage() {
  const { config } = useStoreConfig();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const cleanWa = (config.whatsapp_numero || '').replace(/\D/g, '');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      await createLeadApi({ nombre, email, telefono, mensaje });
      setDone(true);
      setNombre('');
      setEmail('');
      setTelefono('');
      setMensaje('');
    } catch {
      setError('No pudimos enviar tu solicitud. Escríbenos directo por WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <SeoHead
        title="Ventas Corporativas y Contacto | JModulares"
        description="Cotiza sillas ergonómicas y ejecutivas por volumen para tu oficina o empresa en Ecuador."
      />

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="overline" color="secondary.main" fontWeight={800}>
            VENTAS CORPORATIVAS Y ASESORÍA
          </Typography>
          <Typography variant="h2" sx={{ my: 1.5 }}>
            Equipamos tu oficina
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Solicita descuentos especiales por compras de 10, 20 o más sillas. Emitimos comprobantes con RUC y realizamos entregas coordinadas a todo el país.
          </Typography>

          <Paper sx={{ p: 3, bgcolor: '#2C1A14', color: '#FAF5EC' }}>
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
            <Button
              variant="contained"
              color="success"
              startIcon={<WhatsAppIcon />}
              href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                'Hola, quiero solicitar una cotización corporativa de sillas.',
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Cotizar por WhatsApp ahora
            </Button>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Paper variant="outlined" sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 2.5 }}>
              Envíanos tu solicitud
            </Typography>
            {done && (
              <Alert severity="success" sx={{ mb: 2 }}>
                ¡Recibimos tu solicitud! Un asesor se comunicará contigo muy pronto.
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
                  label="Nombre o Empresa"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField
                    label="Correo electrónico"
                    type="email"
                    required
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <TextField
                    label="Teléfono / WhatsApp"
                    required
                    fullWidth
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                  />
                </Stack>
                <TextField
                  label="¿Cuántas sillas necesitas y para qué ciudad?"
                  multiline
                  rows={4}
                  required
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                />
                <Box>
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    disabled={sending}
                  >
                    {sending ? 'Enviando...' : 'Enviar solicitud'}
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
