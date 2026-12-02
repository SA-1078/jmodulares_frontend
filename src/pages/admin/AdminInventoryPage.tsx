import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { ProductVariant } from '../../types/models';
import { fetchInventoryApi, updateInventoryApi } from '../../api/admin.api';

export function AdminInventoryPage() {
  const [items, setItems] = useState<ProductVariant[]>([]);
  const [drafts, setDrafts] = useState<Record<number, number>>({});
  const [message, setMessage] = useState('');

  const load = async () => {
    const res = await fetchInventoryApi(1, 100);
    setItems(res.items);
    const map: Record<number, number> = {};
    res.items.forEach((v) => {
      map[v.id_variante] = v.stock_actual;
    });
    setDrafts(map);
  };

  useEffect(() => {
    void load().catch(() => {});
  }, []);

  const handleSave = async (variantId: number) => {
    await updateInventoryApi(variantId, { stock_actual: drafts[variantId] });
    setMessage('Stock actualizado correctamente.');
    await load();
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h3">Control de Inventario por SKU</Typography>
      {message && <Alert severity="success">{message}</Alert>}

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>SKU</TableCell>
                <TableCell>Silla</TableCell>
                <TableCell>Color</TableCell>
                <TableCell>Bodega</TableCell>
                <TableCell>Stock actual</TableCell>
                <TableCell align="right">Guardar</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((v) => (
                <TableRow key={v.id_variante}>
                  <TableCell>{v.sku}</TableCell>
                  <TableCell>{v.producto?.nombre || `Silla #${v.id_producto}`}</TableCell>
                  <TableCell>{v.color_nombre}</TableCell>
                  <TableCell>{v.ubicacion_bodega || 'Bodega Principal'}</TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      type="number"
                      sx={{ width: 95 }}
                      value={drafts[v.id_variante] ?? v.stock_actual}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [v.id_variante]: Number(e.target.value),
                        }))
                      }
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      variant="contained"
                      color="secondary"
                      onClick={() => void handleSave(v.id_variante)}
                    >
                      Actualizar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Stack>
  );
}
