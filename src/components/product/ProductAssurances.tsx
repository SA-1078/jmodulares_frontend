import { Stack, Typography } from '@mui/material';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import type { Product } from '../../types/models';

export function ProductAssurances({ product }: { product: Product }) {
  const items = [
    ...(product.garantia_meses > 0
      ? [
          {
            icon: <VerifiedUserOutlinedIcon fontSize="small" />,
            text: `${product.garantia_meses} meses de garantía`,
          },
        ]
      : []),
    {
      icon: <StorefrontOutlinedIcon fontSize="small" />,
      text: 'Retiro en tienda sin costo',
    },
    {
      icon: <BuildOutlinedIcon fontSize="small" />,
      text: product.requiere_armado
        ? 'Incluye kit y manual de armado'
        : 'Se entrega armada',
    },
  ];

  return (
    <Stack spacing={0.75}>
      {items.map((item) => (
        <Stack
          key={item.text}
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ color: 'surface.positive' }}
        >
          {item.icon}
          <Typography variant="body2" color="text.primary">
            {item.text}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
