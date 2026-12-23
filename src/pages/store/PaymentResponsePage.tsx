import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import {
  confirmPayphoneApi,
  downloadInvoicePdfApi,
} from '../../api/orders.api';
import { getApiErrorMessage } from '../../api/http';

export function PaymentResponsePage() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    approved: boolean;
    status: string;
    saleId?: number;
    codigo_orden: string;
    total?: number;
    pdfFile?: string | null;
  } | null>(null);
  const confirmedRef = useRef<string | null>(null);

  useEffect(() => {
    const idParam = searchParams.get('id');
    const clientTxId =
      searchParams.get('clientTransactionId') || searchParams.get('clientTxId');
    const demo = searchParams.get('demo') || undefined;

    if (!idParam || !clientTxId) {
      setError('Faltan parámetros de confirmación de Payphone.');
      setLoading(false);
      return;
    }

    const dedupeKey = `${idParam}:${clientTxId}`;
    if (confirmedRef.current === dedupeKey) return;
    confirmedRef.current = dedupeKey;

    void confirmPayphoneApi({
      id: Number(idParam),
      clientTxId,
      demo,
    })
      .then(setResult)
      .catch((err: unknown) =>
        setError(
          getApiErrorMessage(err, 'No pudimos confirmar el pago con Payphone.'),
        ),
      )
      .finally(() => setLoading(false));
  }, [searchParams]);

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        {loading ? (
          <Stack spacing={2} alignItems="center" sx={{ py: 4 }}>
            <CircularProgress color="secondary" />
            <Typography>Verificando transacción con Payphone...</Typography>
          </Stack>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : result?.approved ? (
          <Stack spacing={2} alignItems="center">
            <CheckCircleOutlineIcon color="success" sx={{ fontSize: 64 }} />
            <Typography variant="h3">¡Pago aprobado!</Typography>
            <Typography variant="h6" color="secondary.main">
              Orden {result.codigo_orden}
            </Typography>
            {result.total !== undefined && (
              <Typography variant="body1">
                Total pagado: <strong>${Number(result.total).toFixed(2)}</strong>
              </Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              Tu pedido quedó confirmado. Puedes descargar el comprobante PDF o seguir su estado en tiempo real.
            </Typography>

            <Stack spacing={1.5} sx={{ width: '100%', pt: 1 }}>
              {result.saleId && (
                <Button
                  variant="contained"
                  color="secondary"
                  startIcon={<PictureAsPdfOutlinedIcon />}
                  onClick={() =>
                    void downloadInvoicePdfApi(
                      result.saleId as number,
                      result.codigo_orden,
                    )
                  }
                >
                  Descargar Comprobante PDF
                </Button>
              )}
              <Button
                component={RouterLink}
                to={`/rastrear?codigo=${result.codigo_orden}`}
                variant="outlined"
              >
                Rastrear mi pedido
              </Button>
              <Button component={RouterLink} to="/mis-pedidos">
                Ver todos mis pedidos
              </Button>
            </Stack>
          </Stack>
        ) : (
          <Stack spacing={2} alignItems="center">
            <ErrorOutlineIcon color="error" sx={{ fontSize: 60 }} />
            <Typography variant="h4">Pago no completado</Typography>
            <Typography variant="body2" color="text.secondary">
              Estado reportado por Payphone: {result?.status || 'Rechazado'}
            </Typography>
            <Box>
              <Button component={RouterLink} to="/mis-pedidos" variant="contained">
                Reintentar desde Mis pedidos
              </Button>
            </Box>
          </Stack>
        )}
      </Paper>
    </Container>
  );
}
