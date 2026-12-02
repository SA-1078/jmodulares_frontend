import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormHelperText,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type { Order } from '../../types/models';

interface OrderStatusActionDialogProps {
  order: Order | null;
  targetStatus: 'CANCELADO' | 'REEMBOLSADO' | null;
  submitting: boolean;
  onClose: () => void;
  onConfirm: (payload: {
    motivo_cambio: string;
    restaurar_stock?: boolean;
  }) => Promise<void>;
}

export function OrderStatusActionDialog({
  order,
  targetStatus,
  submitting,
  onClose,
  onConfirm,
}: OrderStatusActionDialogProps) {
  const [motivo, setMotivo] = useState('');
  const [restaurarStock, setRestaurarStock] = useState(false);

  useEffect(() => {
    setMotivo('');
    setRestaurarStock(false);
  }, [order?.id_venta, targetStatus]);

  const isRefund = targetStatus === 'REEMBOLSADO';
  const isValid = motivo.trim().length >= 3;

  return (
    <Dialog open={Boolean(order && targetStatus)} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {isRefund ? 'Confirmar reembolso de pedido' : 'Confirmar cancelación de pedido'}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Orden <strong>{order?.codigo_orden}</strong> ({order?.estado} →{' '}
            <strong>{targetStatus}</strong>). Esta acción es{' '}
            <strong>irreversible</strong> y quedará registrada en el log del sistema.
          </Typography>

          {!isRefund && order?.stock_descontado && (
            <Alert severity="info">
              Al cancelar este pedido pendiente de pago, el stock reservado se
              restaurará automáticamente al inventario.
            </Alert>
          )}

          <TextField
            label={isRefund ? 'Motivo del reembolso *' : 'Motivo de la cancelación *'}
            placeholder={
              isRefund
                ? 'Ej. Cliente solicitó devolución por daño de transporte / garantía'
                : 'Ej. Cliente desistió antes de realizar el pago'
            }
            multiline
            minRows={3}
            fullWidth
            required
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            helperText="Mínimo 3 caracteres (se guarda en auditoría)."
          />

          {isRefund && (
            <div>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={restaurarStock}
                    onChange={(e) => setRestaurarStock(e.target.checked)}
                    color="secondary"
                  />
                }
                label="Devolver unidades al inventario"
              />
              <FormHelperText sx={{ mt: -0.5, ml: 4 }}>
                Actívalo únicamente si las sillas están intactas en bodega y listas
                para volver a venderse. Déjalo desmarcado si hubo daño o garantía.
              </FormHelperText>
            </div>
          )}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} disabled={submitting}>
          Volver
        </Button>
        <Button
          variant="contained"
          color={isRefund ? 'warning' : 'error'}
          disabled={!isValid || submitting}
          onClick={() =>
            void onConfirm({
              motivo_cambio: motivo.trim(),
              restaurar_stock: isRefund ? restaurarStock : undefined,
            })
          }
        >
          {submitting
            ? 'Procesando...'
            : isRefund
              ? 'Confirmar reembolso'
              : 'Confirmar cancelación'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
