import { FormEvent, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LockResetOutlinedIcon from '@mui/icons-material/LockResetOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { forgotPasswordApi, resetPasswordApi } from '../../api/account.api';
import { getApiErrorMessage } from '../../api/http';
import { SeoHead } from '../../components/seo/SeoHead';

export function ForgotPasswordPage() {
  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleRequestCode = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    try {
      const msg = await forgotPasswordApi(email.trim());
      setMessage(msg);
      setStep('reset');
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo enviar el código de verificación.'));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setLoading(true);
    try {
      const msg = await resetPasswordApi({
        email: email.trim(),
        code: code.trim(),
        newPassword,
      });
      setMessage(msg);
      setStep('done');
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Código inválido o expirado.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ py: 7 }}>
      <SeoHead
        title="Recuperar Contraseña | JModulares"
        description="Restablece la contraseña de tu cuenta en JModulares."
      />
      <Paper variant="outlined" sx={{ p: 4 }}>
        <Stack alignItems="center" spacing={1} sx={{ mb: 3, textAlign: 'center' }}>
          <LockResetOutlinedIcon sx={{ fontSize: 38, color: 'secondary.main' }} />
          <Typography variant="h4">Recuperar contraseña</Typography>
          <Typography variant="body2" color="text.secondary">
            {step === 'request'
              ? 'Ingresa tu correo y te enviaremos un código de 6 dígitos.'
              : step === 'reset'
                ? 'Ingresa el código recibido en tu correo y define tu nueva clave.'
                : 'Tu contraseña ya fue actualizada correctamente.'}
          </Typography>
        </Stack>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}

        {step === 'request' && (
          <Box component="form" onSubmit={handleRequestCode}>
            <Stack spacing={2}>
              <TextField
                label="Correo electrónico registrado"
                type="email"
                required
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                size="large"
                disabled={loading}
              >
                {loading ? 'Enviando...' : 'Enviar código'}
              </Button>
            </Stack>
          </Box>
        )}

        {step === 'reset' && (
          <Box component="form" onSubmit={handleReset}>
            <Stack spacing={2}>
              <TextField
                label="Código de 6 dígitos"
                required
                fullWidth
                value={code}
                onChange={(e) => setCode(e.target.value)}
                slotProps={{ htmlInput: { maxLength: 6 } }}
              />
              <TextField
                label="Nueva contraseña (mín. 6 caracteres)"
                type="password"
                required
                fullWidth
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                slotProps={{ htmlInput: { minLength: 6 } }}
              />
              <TextField
                label="Confirmar nueva contraseña"
                type="password"
                required
                fullWidth
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                slotProps={{ htmlInput: { minLength: 6 } }}
              />
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                size="large"
                disabled={loading}
              >
                {loading ? 'Actualizando...' : 'Restablecer contraseña'}
              </Button>
              <Button size="small" onClick={() => setStep('request')}>
                Solicitar otro código
              </Button>
            </Stack>
          </Box>
        )}

        {step === 'done' && (
          <Button
            component={RouterLink}
            to="/login"
            variant="contained"
            color="secondary"
            fullWidth
            size="large"
          >
            Ir a iniciar sesión
          </Button>
        )}

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Link component={RouterLink} to="/login" underline="hover" variant="body2">
            Volver a iniciar sesión
          </Link>
        </Box>
      </Paper>
    </Container>
  );
}
