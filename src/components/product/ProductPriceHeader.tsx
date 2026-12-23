import { Stack, Typography } from '@mui/material';

interface Props {
  unitPrice: number;
  /** Precio normal, para tacharlo cuando se paga menos. */
  regularPrice: number;
  qty: number;
  ivaPorcentaje: number;
}

export function ProductPriceHeader({
  unitPrice,
  regularPrice,
  qty,
  ivaPorcentaje,
}: Props) {
  return (
    <Stack spacing={0.25}>
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="baseline"
        flexWrap="wrap"
        useFlexGap
      >
        {unitPrice < regularPrice && (
          <Typography
            variant="h6"
            sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
          >
            ${regularPrice.toFixed(2)}
          </Typography>
        )}
        <Typography
          variant="h3"
          component="p"
          color="surface.accentText"
          fontWeight={800}
        >
          ${unitPrice.toFixed(2)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {qty > 1 ? 'c/u ' : ''}+ IVA ({ivaPorcentaje}%)
        </Typography>
      </Stack>
      {qty > 1 && (
        <Typography variant="body2" color="text.secondary">
          {qty} unidades: <strong>${(unitPrice * qty).toFixed(2)}</strong> + IVA
        </Typography>
      )}
    </Stack>
  );
}
