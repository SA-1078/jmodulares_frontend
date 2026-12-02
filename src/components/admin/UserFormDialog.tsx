import { FormEvent, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid2 as Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import type { User } from '../../types/models';

export interface UserFormPayload {
  nombre: string;
  email: string;
  telefono: string;
  password?: string;
  rol: 'admin' | 'empleado' | 'cliente';
}

interface Props {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onSave: (payload: UserFormPayload, id?: number) => Promise<void>;
}

export function UserFormDialog({ open, user, onClose, onSave }: Props) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [rol, setRol] = useState<'admin' | 'empleado' | 'cliente'>('cliente');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      setNombre(user.nombre);
      setEmail(user.email);
      setTelefono(user.telefono);
      setRol(user.rol);
      setPassword('');
    } else {
      setNombre('');
      setEmail('');
      setTelefono('');
      setRol('cliente');
      setPassword('');
    }
  }, [user, open]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload: UserFormPayload = {
      nombre,
      email,
      telefono,
      rol,
      ...(password.trim() ? { password: password.trim() } : {}),
    };
    await onSave(payload, user?.id_usuario);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{user ? 'Editar Usuario' : 'Nuevo Usuario'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                label="Nombre completo"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                type="email"
                label="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                label="Teléfono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Rol</InputLabel>
                <Select
                  label="Rol"
                  value={rol}
                  onChange={(e) =>
                    setRol(e.target.value as 'admin' | 'empleado' | 'cliente')
                  }
                >
                  <MenuItem value="admin">Administrador</MenuItem>
                  <MenuItem value="empleado">Empleado / Staff</MenuItem>
                  <MenuItem value="cliente">Cliente</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                type="password"
                required={!user}
                label={user ? 'Nueva contraseña (opcional)' : 'Contraseña (mín. 6)'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                slotProps={{ htmlInput: { minLength: 6 } }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained" color="secondary">
            Guardar usuario
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
