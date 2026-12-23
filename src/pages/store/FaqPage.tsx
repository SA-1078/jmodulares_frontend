import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link as RouterLink } from 'react-router-dom';
import { fetchFaqsApi } from '../../api/faq.api';
import { FaqList } from '../../components/faq/FaqList';
import { SeoHead } from '../../components/seo/SeoHead';
import { useStoreConfig } from '../../context/StoreConfigContext';
import type { Faq } from '../../types/faq';
import { buildFaqJsonLd, filterFaqs } from '../../utils/faq';
import { buildWhatsappLink } from '../../utils/whatsapp';

export function FaqPage() {
  const { config } = useStoreConfig();
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [search, setSearch] = useState('');
  const visible = filterFaqs(faqs, search);
  const whatsappHref = buildWhatsappLink(
    config.whatsapp_numero,
    'Hola, tengo una pregunta sobre sus sillas.',
  );

  useEffect(() => {
    void fetchFaqsApi()
      .then((items) => {
        setFaqs(items);
        setStatus('ready');
      })
      .catch(() => setStatus('failed'));
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
      <SeoHead
        title="Preguntas frecuentes | JModulares"
        description="Resuelve tus dudas sobre pagos, envíos, garantía y armado de sillas en JModulares."
        jsonLd={buildFaqJsonLd(faqs)}
      />
      <Typography
        variant="h2"
        component="h1"
        sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 3 }}
      >
        Preguntas frecuentes
      </Typography>

      {status === 'loading' && (
        <Box sx={{ py: 6, textAlign: 'center' }}>
          <CircularProgress color="secondary" />
        </Box>
      )}
      {status === 'failed' && (
        <Alert severity="error">
          No pudimos cargar las preguntas. Recarga la página para intentarlo de
          nuevo.
        </Alert>
      )}
      {status === 'ready' && faqs.length === 0 && (
        <Typography color="text.secondary">
          Estamos preparando esta sección. Mientras tanto, escríbenos y te
          respondemos.
        </Typography>
      )}
      {faqs.length > 0 && (
        <>
          <TextField
            fullWidth
            placeholder="Busca: envío, garantía, transferencia..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ mb: 4 }}
            slotProps={{
              htmlInput: { 'aria-label': 'Buscar en las preguntas' },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />
          {visible.length > 0 ? (
            <FaqList faqs={visible} />
          ) : (
            <Typography color="text.secondary">
              No hay preguntas que coincidan con «{search.trim()}».
            </Typography>
          )}
        </>
      )}

      <Paper variant="outlined" sx={{ mt: 5, p: 3, borderColor: 'divider' }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems={{ sm: 'center' }}
          justifyContent="space-between"
        >
          <Typography variant="h6">¿Tienes otra pregunta?</Typography>
          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
            {whatsappHref && (
              <Button
                variant="contained"
                color="success"
                startIcon={<WhatsAppIcon />}
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </Button>
            )}
            <Button variant="outlined" component={RouterLink} to="/contacto">
              Contacto
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
}
