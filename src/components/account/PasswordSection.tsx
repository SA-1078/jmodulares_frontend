import { useState } from 'react';
import { TextField } from '@mui/material';
import { changePasswordApi } from '../../api/account.api';
import { getApiErrorMessage } from '../../api/http';
import { AccountSectionForm } from './AccountSectionForm';

const MIN_LENGTH = 6;

export function PasswordSection() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const mismatch = confirm !== '' && confirm !== next;

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await changePasswordApi({ currentPassword: current, newPassword: next });
      setCurrent('');
      setNext('');
      setConfirm('');
      setMessage({ type: 'success', text: 'Contraseña actualizada.' });
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: getApiErrorMessage(err, 'No se pudo cambiar la contraseña.'),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AccountSectionForm
      title="Contraseña"
      description="Al cambiarla se cierra tu sesión en los demás dispositivos."
      message={message}
      submitLabel="Cambiar contraseña"
      saving={saving}
      canSubmit={
        current !== '' && next.length >= MIN_LENGTH && confirm === next
      }
      onSubmit={() => void save()}
    >
      <TextField
        fullWidth
        required
        type="password"
        label="Contraseña actual"
        autoComplete="current-password"
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
      />
      <TextField
        fullWidth
        required
        type="password"
        label="Nueva contraseña"
        helperText={`Mínimo ${MIN_LENGTH} caracteres.`}
        autoComplete="new-password"
        value={next}
        onChange={(e) => setNext(e.target.value)}
      />
      <TextField
        fullWidth
        required
        type="password"
        label="Repite la nueva contraseña"
        error={mismatch}
        helperText={mismatch ? 'Las contraseñas no coinciden.' : ''}
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
    </AccountSectionForm>
  );
}
