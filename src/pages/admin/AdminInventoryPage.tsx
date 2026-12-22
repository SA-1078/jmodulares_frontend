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
import { getApiErrorMessage } from '../../api/http';

export function AdminInventoryPage() {
  const [items, setItems] = useState<ProductVariant[]>([]);
  const [drafts, setDrafts] = useState<Record<number, number>>({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState<number | null>(null);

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

  const handleSave = async (variant: ProductVariant) => {
    const id = variant.id_variante;
    setSavingId(id);
    setMessage('');
    setError('');
    try {
      const saved = await updateInventoryApi(id, {
        stock_actual: drafts[id],
        stock_anterior: variant.stock_actual,
      });
      // El stock devuelto ya descuenta las ventas ocurridas mientras se editaba.
      setItems((prev) =>
        prev.map((v) =>
          v.id_variante === id ? { ...v, stock_actual: saved.stock_actual } : v,
        ),
      );
      setDrafts((prev) => ({ ...prev, [id]: saved.stock_actual }));
      setMessage(`Stock de ${variant.sku} actualizado: ${saved.stock_actual}.`);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo actualizar el stock.'));
    } finally {
      setSavingId(null);
    }
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h3">Control de Inventario por SKU</Typography>
      {message && <Alert severity="success">{message}</Alert>}
      {error && <Alert severity="error">{error}</Alert>}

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
                      disabled={savingId !== null}
                      onClick={() => void handleSave(v)}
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
