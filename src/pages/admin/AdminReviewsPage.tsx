import { FormEvent, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Rating,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { CommentItem } from '../../types/models';
import {
  deleteCommentApi,
  fetchAllCommentsApi,
  updateCommentApi,
} from '../../api/admin-entities.api';
import { useAdminAction } from '../../hooks/useAdminAction';

export function AdminReviewsPage() {
  const [reviews, setReviews] = useState<CommentItem[]>([]);
  const [editing, setEditing] = useState<CommentItem | null>(null);
  const [comentario, setComentario] = useState('');
  const [calificacion, setCalificacion] = useState(5);
  const [notice, setNotice] = useState('');
  const { error, busy, run, clearError } = useAdminAction();

  const load = async () => {
    setReviews(await fetchAllCommentsApi());
  };

  /** Guarda un cambio, avisa del resultado y recarga la lista. */
  const apply = async (
    action: () => Promise<unknown>,
    success: string,
    failure: string,
  ) => {
    setNotice('');
    if (!(await run(action, failure))) return false;
    setNotice(success);
    await load().catch(() => {});
    return true;
  };

  useEffect(() => {
    void load().catch(() => {});
  }, []);

  const handleToggleModerated = async (rev: CommentItem) => {
    const next = !(rev.moderado ?? true);
    await apply(
      () => updateCommentApi(rev.id_resena, { moderado: next }),
      next ? 'Reseña aprobada y visible en tienda.' : 'Reseña ocultada de la tienda.',
      'No se pudo cambiar la visibilidad de la reseña.',
    );
  };

  const openEdit = (rev: CommentItem) => {
    clearError();
    setEditing(rev);
    setComentario(rev.comentario);
    setCalificacion(rev.calificacion);
  };

  const closeEdit = () => {
    clearError();
    setEditing(null);
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const ok = await apply(
      () => updateCommentApi(editing.id_resena, { comentario, calificacion }),
      'Reseña actualizada.',
      'No se pudo actualizar la reseña.',
    );
    if (ok) setEditing(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar esta reseña permanentemente?')) return;
    await apply(
      () => deleteCommentApi(id),
      'Reseña eliminada.',
      'No se pudo eliminar la reseña.',
    );
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h3">Reseñas de Productos</Typography>
      {notice && <Alert severity="info">{notice}</Alert>}
      {error && !editing && <Alert severity="error">{error}</Alert>}

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Producto</TableCell>
                <TableCell>Autor</TableCell>
                <TableCell>Calificación</TableCell>
                <TableCell>Comentario</TableCell>
                <TableCell>Visible</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reviews.map((rev) => {
                const visible = rev.moderado ?? true;
                return (
                  <TableRow key={rev.id_resena}>
                    <TableCell>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {rev.productName || `Producto #${rev.id_producto}`}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(rev.fecha).toLocaleDateString('es-EC')}
                      </Typography>
                    </TableCell>
                    <TableCell>{rev.authorName}</TableCell>
                    <TableCell>
                      <Rating value={rev.calificacion} size="small" readOnly />
                    </TableCell>
                    <TableCell sx={{ maxWidth: 320 }}>{rev.comentario}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Switch
                          size="small"
                          color="secondary"
                          checked={visible}
                          onChange={() => void handleToggleModerated(rev)}
                        />
                        <Chip
                          size="small"
                          label={visible ? 'Visible' : 'Oculta'}
                          color={visible ? 'success' : 'default'}
                        />
                      </Stack>
                    </TableCell>
                    <TableCell align="right">
                      <IconButton onClick={() => openEdit(rev)}>
                        <EditOutlinedIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => void handleDelete(rev.id_resena)}
                      >
                        <DeleteOutlineIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
              {reviews.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No hay reseñas registradas aún.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={Boolean(editing)} onClose={closeEdit} maxWidth="sm" fullWidth>
        <Box component="form" onSubmit={handleSaveEdit}>
          <DialogTitle>Editar Reseña</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Typography variant="body2">Calificación:</Typography>
                <Rating
                  value={calificacion}
                  onChange={(_e, val) => setCalificacion(val || 5)}
                />
              </Stack>
              <TextField
                fullWidth
                required
                multiline
                rows={3}
                label="Comentario"
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
              />
            </Stack>
          </DialogContent>
          {error && <Alert severity="error">{error}</Alert>}
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={closeEdit}>Cancelar</Button>
            <Button type="submit" variant="contained" color="secondary" disabled={busy}>
              Guardar cambios
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Stack>
  );
}
