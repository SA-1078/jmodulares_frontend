import { FormEvent, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Link,
  Paper,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getApiErrorMessage } from '../../api/http';

export function AuthPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, register } = useAuth();
  const [tab, setTab] = useState(
    searchParams.get('modo') === 'registro' ? 1 : 0,
  );

  useEffect(() => {
    setTab(searchParams.get('modo') === 'registro' ? 1 : 0);
  }, [searchParams]);
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const loggedUser =
        tab === 0
          ? await login(email, password)
          : await register({ nombre, email, telefono, password });

      const redirectParam = searchParams.get('redirect');
      const safeRedirect =
        redirectParam &&
        redirectParam.startsWith('/') &&
        !redirectParam.startsWith('//')
          ? redirectParam
          : null;

      if (safeRedirect) {
        navigate(safeRedirect);
      } else if (loggedUser.rol === 'admin' || loggedUser.rol === 'empleado') {
        navigate('/admin');
      } else {
        navigate('/mis-pedidos');
      }
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Credenciales o datos inválidos.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ py: 7 }}>
      <Paper variant="outlined" sx={{ p: 4 }}>
        <Typography variant="h4" sx={{ textAlign: 'center', mb: 2 }}>
          Mi cuenta
        </Typography>

        <Tabs
          value={tab}
          onChange={(_e, v) => {
            setTab(v);
            setError('');
          }}
          variant="fullWidth"
          sx={{ mb: 3 }}
        >
          <Tab label="Iniciar sesión" />
          <Tab label="Crear cuenta" />
        </Tabs>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            {tab === 1 && (
              <>
                <TextField
                  label="Nombre completo"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
                <TextField
                  label="Teléfono"
                  required
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                />
              </>
            )}
            <TextField
              label="Correo electrónico"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Contraseña"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {tab === 0 && (
              <Box sx={{ textAlign: 'right', mt: -0.5 }}>
                <Link
                  component={RouterLink}
                  to="/recuperar-clave"
                  variant="body2"
                  underline="hover"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </Box>
            )}
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              size="large"
              disabled={loading}
            >
              {tab === 0 ? 'Ingresar' : 'Registrarme'}
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
}
