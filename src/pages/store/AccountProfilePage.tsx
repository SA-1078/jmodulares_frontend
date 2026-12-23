import { FormEvent, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  Grid2 as Grid,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { changePasswordApi, updateProfileApi } from '../../api/account.api';
import { getApiErrorMessage } from '../../api/http';
import { SeoHead } from '../../components/seo/SeoHead';

export function AccountProfilePage() {
  const { user, loading: authLoading, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [tipoId, setTipoId] = useState('CEDULA');
  const [identificacion, setIdentificacion] = useState('');
  const [razonSocial, setRazonSocial] = useState('');
  const [provincia, setProvincia] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [direccion, setDireccion] = useState('');
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passMsg, setPassMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [savingPass, setSavingPass] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
      return;
    }
    setNombre(user.nombre || '');
    setTelefono(user.telefono || '');
    setTipoId(user.tipo_identificacion || 'CEDULA');
    setIdentificacion(user.identificacion || '');
    setRazonSocial(user.razon_social || '');
    setProvincia(user.provincia || '');
    setCiudad(user.ciudad || '');
    setDireccion(user.direccion_entrega || '');
  }, [user, authLoading, navigate]);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      await updateProfileApi({
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        tipo_identificacion: tipoId,
        identificacion: identificacion.trim() || undefined,
        razon_social: razonSocial.trim() || undefined,
        provincia: provincia.trim() || undefined,
        ciudad: ciudad.trim() || undefined,
        direccion_entrega: direccion.trim() || undefined,
      });
      await refreshUser();
      setProfileMsg({
        type: 'success',
        text: 'Perfil actualizado. Estos datos se pre-llenarán en tu próximo checkout.',
      });
    } catch (err: unknown) {
      setProfileMsg({
        type: 'error',
        text: getApiErrorMessage(err, 'No se pudo actualizar tu perfil.'),
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    if (newPassword !== confirmPassword) {
      setPassMsg({ type: 'error', text: 'Las nuevas contraseñas no coinciden.' });
      return;
    }
    setSavingPass(true);
    try {
      await changePasswordApi({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPassMsg({ type: 'success', text: 'Contraseña actualizada correctamente.' });
    } catch (err: unknown) {
      setPassMsg({
        type: 'error',
        text: getApiErrorMessage(err, 'No se pudo cambiar la contraseña.'),
      });
    } finally {
      setSavingPass(false);
    }
  };

  if (authLoading) {
    return (
      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress color="secondary" />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <SeoHead
        title="Mi Cuenta | JModulares"
        description="Administra tus datos personales, facturación, dirección de entrega y contraseña."
      />

      <Typography variant="h3" sx={{ mb: 0.5 }}>
        Mi cuenta
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        {user?.email} · Guarda tus datos de facturación (Cédula o RUC) y dirección para comprar más rápido.
      </Typography>

      <Stack spacing={4}>
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h5" sx={{ mb: 2.5 }}>
            Datos personales, facturación y entrega
          </Typography>
          {profileMsg && (
            <Alert severity={profileMsg.type} sx={{ mb: 2 }}>
              {profileMsg.text}
            </Alert>
          )}
          <Box component="form" onSubmit={handleSaveProfile}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required label="Nombre completo" slotProps={{ htmlInput: { maxLength: 100 } }} value={nombre} onChange={(e) => setNombre(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required label="Teléfono / WhatsApp" slotProps={{ htmlInput: { maxLength: 20 } }} value={telefono} onChange={(e) => setTelefono(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 0.5 }}>Facturación (Persona Natural o Empresa)</Divider>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Select fullWidth value={tipoId} onChange={(e) => setTipoId(e.target.value)}>
                  <MenuItem value="CEDULA">Cédula</MenuItem>
                  <MenuItem value="RUC">RUC (Empresa)</MenuItem>
                  <MenuItem value="PASAPORTE">Pasaporte</MenuItem>
                </Select>
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField fullWidth label="Número de Cédula / RUC" slotProps={{ htmlInput: { maxLength: 30 } }} value={identificacion} onChange={(e) => setIdentificacion(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth label="Razón social (opcional para empresas)" slotProps={{ htmlInput: { maxLength: 160 } }} value={razonSocial} onChange={(e) => setRazonSocial(e.target.value)} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 0.5 }}>Dirección predeterminada</Divider>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Provincia" slotProps={{ htmlInput: { maxLength: 100 } }} value={provincia} onChange={(e) => setProvincia(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Ciudad" slotProps={{ htmlInput: { maxLength: 100 } }} value={ciudad} onChange={(e) => setCiudad(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth label="Dirección exacta y referencia" slotProps={{ htmlInput: { maxLength: 400 } }} value={direccion} onChange={(e) => setDireccion(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Button type="submit" variant="contained" color="secondary" disabled={savingProfile}>
                  {savingProfile ? 'Guardando...' : 'Guardar datos de cuenta'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>

        <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h5" sx={{ mb: 2.5 }}>
            Cambiar contraseña
          </Typography>
          {passMsg && (
            <Alert severity={passMsg.type} sx={{ mb: 2 }}>
              {passMsg.text}
            </Alert>
          )}
          <Box component="form" onSubmit={handleChangePassword}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth required type="password" label="Contraseña actual" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required type="password" label="Nueva contraseña (mín. 6)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} slotProps={{ htmlInput: { minLength: 6 } }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required type="password" label="Confirmar nueva contraseña" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} slotProps={{ htmlInput: { minLength: 6 } }} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Button type="submit" variant="outlined" color="primary" disabled={savingPass}>
                  {savingPass ? 'Actualizando...' : 'Actualizar contraseña'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Stack>
    </Container>
  );
}
