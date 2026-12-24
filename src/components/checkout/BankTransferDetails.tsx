import { Alert, Box, Button, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { formatDeadline } from '../../utils/ecuadorDate';
import { getBankRows } from '../../utils/bankDetails';
import { buildWhatsappLink } from '../../utils/whatsapp';
import { CopyableRow } from './CopyableRow';

interface Props {
  codigoOrden: string;
  total: number;
  /** Hasta cuándo se reserva el pedido sin pago. */
  venceEn?: string | null;
}

export function BankTransferDetails({ codigoOrden, total, venceEn }: Props) {
  const { config } = useStoreConfig();
  const rows = getBankRows(config.datos_bancarios);
  const amount = Number(total).toFixed(2);
  const whatsappHref = buildWhatsappLink(
    config.whatsapp_numero,
    rows.length > 0
      ? `Hola, hice la transferencia de $${amount} del pedido ${codigoOrden}. Adjunto el comprobante.`
      : `Hola, quiero pagar por transferencia el pedido ${codigoOrden} ($${amount}). ¿Me envían los datos de la cuenta?`,
  );

  return (
    <Box
      sx={{ p: 2, bgcolor: 'surface.soft', border: '1px solid var(--mui-palette-divider)', borderRadius: 3 }}
    >
      {rows.length > 0 ? (
        <>
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5 }}>
            Transfiere a esta cuenta
          </Typography>
          <CopyableRow
            label="Monto exacto"
            value={`$${amount}`}
            copyValue={amount}
          />
          {rows.map((row) => (
            <CopyableRow key={row.label} {...row} />
          ))}
          <CopyableRow label="Referencia" value={codigoOrden} />
        </>
      ) : (
        <Alert severity="info">
          {whatsappHref
            ? 'Escríbenos por WhatsApp y te enviamos los datos de la cuenta.'
            : 'Contáctanos y te enviamos los datos de la cuenta.'}
        </Alert>
      )}
      {venceEn && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          Reservamos tu pedido hasta el {formatDeadline(venceEn)}. Envíanos el
          comprobante antes; si no, se cancelará.
        </Typography>
      )}
      {whatsappHref && (
        <Button
          fullWidth
          variant="contained"
          color="success"
          startIcon={<WhatsAppIcon />}
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          sx={{ mt: 2 }}
        >
          {rows.length > 0 ? 'Enviar comprobante por WhatsApp' : 'Pedir los datos'}
        </Button>
      )}
    </Box>
  );
}
