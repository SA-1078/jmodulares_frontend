import { useEffect, useState } from 'react';
import {
  Alert,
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
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { User } from '../../types/models';
import { useAuth } from '../../context/AuthContext';
import {
  createUserApi,
  deleteUserApi,
  fetchUsersApi,
  updateUserApi,
} from '../../api/admin-entities.api';
import {
  UserFormDialog,
  UserFormPayload,
} from '../../components/admin/UserFormDialog';
import { useAdminAction } from '../../hooks/useAdminAction';

export function AdminUsersPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [notice, setNotice] = useState('');
  const { error, run } = useAdminAction();

  const load = async (q?: string) => {
    const res = await fetchUsersApi(q);
    setUsers(res.items);
  };

  useEffect(() => {
    void load(search).catch(() => {});
  }, [search]);

  const handleSave = async (payload: UserFormPayload, id?: number) => {
    if (id) {
      await updateUserApi(id, payload);
      setNotice('Usuario actualizado correctamente.');
    } else {
      await createUserApi({
        ...payload,
        password: payload.password || '',
      });
      setNotice('Usuario creado correctamente.');
    }
    await load(search).catch(() => {});
  };

  const handleDelete = async (u: User) => {
    if (u.id_usuario === currentUser?.id_usuario) return;
    const confirmed = window.confirm(
      `¿Eliminar al usuario "${u.nombre}" (${u.email})?\n\nTambién se borran su carrito y su historial, y sus reseñas quedan sin nombre. Los pedidos se conservan por obligación tributaria. No se puede deshacer.`,
    );
    if (!confirmed) return;
    setNotice('');
    const ok = await run(
      () => deleteUserApi(u.id_usuario),
      'No se pudo eliminar el usuario.',
    );
    if (!ok) return;
    setNotice('Usuario eliminado.');
    await load(search).catch(() => {});
  };

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={2}>
        <Typography variant="h3">Usuarios y Roles</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField
            size="small"
            fullWidth
            placeholder="Buscar nombre o correo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button
            variant="contained"
            color="secondary"
            startIcon={<AddIcon />}
            sx={{ flexShrink: 0 }}
            onClick={() => {
              setEditing(null);
              setDialogOpen(true);
            }}
          >
            Nuevo usuario
          </Button>
        </Stack>
      </Stack>

      {notice && <Alert severity="success">{notice}</Alert>}
      {error && <Alert severity="error">{error}</Alert>}

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>Correo</TableCell>
                <TableCell>Teléfono</TableCell>
                <TableCell>Rol</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id_usuario}>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {u.nombre}
                    </Typography>
                  </TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.telefono}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={u.rol.toUpperCase()}
                      color={
                        u.rol === 'admin'
                          ? 'secondary'
                          : u.rol === 'empleado'
                            ? 'primary'
                            : 'default'
                      }
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      onClick={() => {
                        setEditing(u);
                        setDialogOpen(true);
                      }}
                    >
                      <EditOutlinedIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      disabled={u.id_usuario === currentUser?.id_usuario}
                      onClick={() => void handleDelete(u)}
                    >
                      <DeleteOutlineIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <UserFormDialog
        open={dialogOpen}
        user={editing}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </Stack>
  );
}
