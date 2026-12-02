import { useEffect, useState } from 'react';
import {
  Button,
  Chip,
  IconButton,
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
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Category, Product } from '../../types/models';
import { fetchCategories, fetchProducts } from '../../api/catalog.api';
import {
  createProductApi,
  deleteProductApi,
  updateProductApi,
} from '../../api/admin.api';
import { ProductFormDialog } from '../../components/admin/ProductFormDialog';

export function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const loadData = async () => {
    const [prodRes, cats] = await Promise.all([
      fetchProducts({ limit: 100 }),
      fetchCategories(),
    ]);
    setProducts(prodRes.items);
    setCategories(cats);
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleSave = async (
    payload: Record<string, unknown>,
    editId?: number,
  ) => {
    if (editId) {
      await updateProductApi(editId, payload);
    } else {
      await createProductApi(payload);
    }
    await loadData();
  };

  const handleDelete = async (id: number) => {
    await deleteProductApi(id);
    await loadData();
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
      >
        <Typography variant="h3">Sillas y Variantes</Typography>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          Nueva silla
        </Button>
      </Stack>

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Modelo</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Precio</TableCell>
                <TableCell>Variantes / Stock</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((p) => (
                <TableRow key={p.id_producto}>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {p.nombre}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      /{p.slug}
                    </Typography>
                  </TableCell>
                  <TableCell>{p.categoria?.nombre || '-'}</TableCell>
                  <TableCell>
                    ${Number(p.precio_oferta ?? p.precio_base).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {p.variantes?.map((v) => (
                        <Chip
                          key={v.id_variante}
                          size="small"
                          label={`${v.color_nombre}: ${v.stock_actual}`}
                        />
                      ))}
                    </Stack>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      onClick={() => {
                        setEditing(p);
                        setDialogOpen(true);
                      }}
                    >
                      <EditOutlinedIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => void handleDelete(p.id_producto)}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <ProductFormDialog
        open={dialogOpen}
        categories={categories}
        product={editing}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </Stack>
  );
}
