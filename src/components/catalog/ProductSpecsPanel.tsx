import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import type { Product } from '../../types/models';
import { DISPLAY_FONT } from '../../theme/theme';

export function ProductSpecsPanel({ product }: { product: Product }) {
  const specs = product.especificaciones || {};
  const dims = product.dimensiones || {};

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Material principal', value: product.material },
    ...(product.peso_soportado_kg
      ? [{ label: 'Peso soportado', value: `${product.peso_soportado_kg} kg` }]
      : []),
    ...(specs.soporte_lumbar !== undefined
      ? [{ label: 'Soporte lumbar', value: specs.soporte_lumbar ? 'Sí, integrado' : 'Estándar' }]
      : []),
    ...(specs.reposabrazos ? [{ label: 'Reposabrazos', value: specs.reposabrazos }] : []),
    ...(specs.reclinacion ? [{ label: 'Reclinación', value: specs.reclinacion }] : []),
    ...(specs.piston ? [{ label: 'Pistón', value: specs.piston }] : []),
    ...(specs.base ? [{ label: 'Base', value: specs.base }] : []),
    ...(dims.alto_cm ? [{ label: 'Alto total', value: `${dims.alto_cm} cm` }] : []),
    ...(dims.ancho_cm ? [{ label: 'Ancho', value: `${dims.ancho_cm} cm` }] : []),
    ...(dims.profundo_cm ? [{ label: 'Profundidad', value: `${dims.profundo_cm} cm` }] : []),
    { label: 'Garantía', value: `${product.garantia_meses} meses` },
    { label: 'Armado', value: product.requiere_armado ? 'Incluye kit y manual de armado' : 'Se entrega armada' },
  ];

  return (
    <Paper sx={{ p: 3.5, mt: 4, border: '1px solid #EFE4D6' }} elevation={0}>
      <Typography variant="h5" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500, mb: 2.5 }}>
        Especificaciones técnicas y dimensiones
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          gap: 2,
        }}
      >
        {rows.map((row) => (
          <Stack
            key={row.label}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ py: 1, borderBottom: '1px dashed #EADFD1' }}
          >
            <Typography variant="body2" color="text.secondary">
              {row.label}
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {row.value}
            </Typography>
          </Stack>
        ))}
      </Box>

      {product.precios_volumen && product.precios_volumen.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
            Descuentos corporativos por volumen
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {product.precios_volumen.map((tier) => (
              <Chip
                key={tier.min_cantidad}
                icon={<CheckCircleOutlineIcon />}
                label={`Desde ${tier.min_cantidad} unidades: $${Number(tier.precio_unitario).toFixed(2)} c/u`}
                color="secondary"
                variant="outlined"
              />
            ))}
          </Stack>
        </Box>
      )}
    </Paper>
  );
}
