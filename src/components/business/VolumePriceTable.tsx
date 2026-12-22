import {
  Box,
  Link,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import type { Product } from '../../types/models';

/** Precios por cantidad configurados en cada silla; oculta si no hay ninguno. */
export function VolumePriceTable({ products }: { products: Product[] }) {
  const withTiers = products.filter((p) => p.precios_volumen?.length);
  if (withTiers.length === 0) return null;

  return (
    <Box component="section" sx={{ mt: { xs: 5, md: 7 } }}>
      <Typography variant="h4" component="h2">
        Precios por cantidad
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5 }}>
        Precio por silla, sin IVA. Se aplica solo al comprar en la tienda.
      </Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Silla</TableCell>
              <TableCell>1 unidad</TableCell>
              <TableCell>Por cantidad</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {withTiers.map((product) => (
              <TableRow key={product.id_producto}>
                <TableCell>
                  <Link
                    component={RouterLink}
                    to={`/producto/${product.slug}`}
                    color="inherit"
                    fontWeight={600}
                  >
                    {product.nombre}
                  </Link>
                </TableCell>
                <TableCell>
                  $
                  {Number(product.precio_oferta ?? product.precio_base).toFixed(2)}
                </TableCell>
                <TableCell>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={{ xs: 0.5, sm: 3 }}
                  >
                    {[...(product.precios_volumen ?? [])]
                      .sort((a, b) => a.min_cantidad - b.min_cantidad)
                      .map((tier) => (
                        <span key={tier.min_cantidad}>
                          {tier.min_cantidad}+:{' '}
                          <strong>
                            ${Number(tier.precio_unitario).toFixed(2)}
                          </strong>
                        </span>
                      ))}
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
