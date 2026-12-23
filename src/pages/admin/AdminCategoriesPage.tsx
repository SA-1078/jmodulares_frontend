import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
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
import type { Category } from '../../types/models';
import { fetchCategories } from '../../api/catalog.api';
import {
  createCategoryApi,
  deleteCategoryApi,
  updateCategoryApi,
} from '../../api/admin-entities.api';
import { resolveAssetUrl } from '../../api/http';
import { CategoryFormDialog } from '../../components/admin/CategoryFormDialog';
import { useAdminAction } from '../../hooks/useAdminAction';

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [notice, setNotice] = useState('');
  const { error, run } = useAdminAction();

  const load = async () => {
    setCategories(await fetchCategories());
  };

  useEffect(() => {
    void load();
  }, []);

  const handleSave = async (payload: Partial<Category>, id?: number) => {
    if (id) {
      await updateCategoryApi(id, payload);
      setNotice('Categoría actualizada. Ya se refleja en el carrusel del Home.');
    } else {
      await createCategoryApi(payload);
      setNotice('Categoría creada. Ya aparece en el carrusel del Home y en el catálogo.');
    }
    await load().catch(() => {});
  };

  const handleDelete = async (cat: Category) => {
    if (!window.confirm(`¿Eliminar la categoría "${cat.nombre}"?`)) return;
    setNotice('');
    const ok = await run(
      () => deleteCategoryApi(cat.id_categoria),
      'No se pudo eliminar la categoría.',
    );
    if (!ok) return;
    setNotice(`Categoría "${cat.nombre}" eliminada.`);
    await load().catch(() => {});
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
      >
        <Box>
          <Typography variant="h3">Categorías</Typography>
          <Typography variant="body2" color="text.secondary">
            Todas las categorías aquí aparecen automáticamente en el carrusel del Home y los filtros de tienda.
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          Nueva categoría
        </Button>
      </Stack>

      {notice && <Alert severity="success">{notice}</Alert>}
      {error && <Alert severity="error">{error}</Alert>}

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Orden</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Estilo tarjeta</TableCell>
                <TableCell>Sillas</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {categories.map((cat) => (
                <TableRow key={cat.id_categoria}>
                  <TableCell>{cat.orden}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      {cat.imagen_url && (
                        <Box
                          component="img"
                          src={resolveAssetUrl(cat.imagen_url)}
                          alt={cat.nombre}
                          sx={{ width: 46, height: 46, borderRadius: 2, objectFit: 'cover' }}
                        />
                      )}
                      <Box>
                        <Typography variant="subtitle2" fontWeight={700}>
                          {cat.nombre}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          /{cat.slug}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={cat.nombre}
                      sx={{
                        bgcolor: cat.color_fondo,
                        color: cat.color_texto,
                        fontWeight: 700,
                      }}
                    />
                  </TableCell>
                  <TableCell>{cat.totalProductos ?? 0}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      onClick={() => {
                        setEditing(cat);
                        setDialogOpen(true);
                      }}
                    >
                      <EditOutlinedIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => void handleDelete(cat)}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <CategoryFormDialog
        open={dialogOpen}
        category={editing}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </Stack>
  );
}
