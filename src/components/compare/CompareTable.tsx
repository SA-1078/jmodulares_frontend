import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import type { Product } from '../../types/models';
import { getProductSpecs } from '../../utils/productSpecs';
import { CompareProductHeader } from './CompareProductHeader';

const LABEL_SX = {
  position: 'sticky',
  left: 0,
  zIndex: 1,
  bgcolor: 'background.paper',
  width: { xs: 104, md: 180 },
  minWidth: { xs: 104, md: 180 },
  color: 'text.secondary',
};

function buildRows(products: Product[]) {
  const specs = products.map((product) => {
    const variants = product.variantes.filter((v) => v.activo !== false);
    const values = new Map(
      getProductSpecs(product).map((s) => [s.label, s.value]),
    );
    values.set('Colores', variants.map((v) => v.color_nombre).join(', '));
    values.set(
      'Disponibilidad',
      variants.some((v) => v.stock_actual > 0) ? 'En stock' : 'Agotada',
    );
    return values;
  });
  const labels = [...new Set(specs.flatMap((values) => [...values.keys()]))];
  return labels.map((label) => {
    const values = specs.map((v) => v.get(label) || '—');
    return { label, values, differs: new Set(values).size > 1 };
  });
}

/** Resalta en negrita las filas en las que las sillas no coinciden. */
export function CompareTable({ products }: { products: Product[] }) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={LABEL_SX} />
            {products.map((product) => (
              <TableCell
                key={product.id_producto}
                sx={{
                  verticalAlign: 'top',
                  minWidth: { xs: 150, md: 190 },
                  maxWidth: 260,
                }}
              >
                <CompareProductHeader product={product} />
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {buildRows(products).map((row) => (
            <TableRow key={row.label}>
              <TableCell component="th" scope="row" sx={LABEL_SX}>
                {row.label}
              </TableCell>
              {row.values.map((value, i) => (
                <TableCell
                  key={products[i].id_producto}
                  sx={{ fontWeight: row.differs ? 600 : 400 }}
                >
                  {value}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
