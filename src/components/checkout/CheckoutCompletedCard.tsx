import { Button, Container, Paper, Stack, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link as RouterLink } from 'react-router-dom';
import { BankTransferDetails } from './BankTransferDetails';

export function CheckoutCompletedCard({
  codigoOrden,
  whatsappUrl,
  transferTotal,
  venceEn,
}: {
  codigoOrden: string;
  whatsappUrl?: string;
  /** Total a transferir; solo en pedidos por transferencia. */
  transferTotal?: number;
  venceEn?: string | null;
}) {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 1.5 }}>
          ¡Pedido registrado!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Tu código de seguimiento es <strong>{codigoOrden}</strong>.
        </Typography>
        <Stack spacing={1.5}>
          {transferTotal !== undefined && (
            <>
              <BankTransferDetails
                codigoOrden={codigoOrden}
                total={transferTotal}
                venceEn={venceEn}
              />
              <Typography variant="body2" color="text.secondary">
                Puedes volver a ver estos datos en Mis pedidos.
              </Typography>
            </>
          )}
          {whatsappUrl && (
            <Button
              variant="contained"
              color="success"
              size="large"
              startIcon={<WhatsAppIcon />}
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Abrir WhatsApp con mi pedido
            </Button>
          )}
          <Button
            component={RouterLink}
            to={`/rastrear?codigo=${codigoOrden}`}
            variant="outlined"
          >
            Rastrear mi pedido
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
