import { TextField } from '@mui/material';
import type { ProfileFields } from '../../utils/accountProfile';

interface Props {
  values: ProfileFields;
  email: string;
  onChange: (patch: Partial<ProfileFields>) => void;
}

export function PersonalFields({ values, email, onChange }: Props) {
  return (
    <>
      <TextField
        fullWidth
        required
        label="Nombre completo"
        autoComplete="name"
        slotProps={{ htmlInput: { maxLength: 100 } }}
        value={values.nombre}
        onChange={(e) => onChange({ nombre: e.target.value })}
      />
      <TextField
        fullWidth
        required
        type="tel"
        label="Teléfono / WhatsApp"
        autoComplete="tel"
        slotProps={{ htmlInput: { maxLength: 20 } }}
        value={values.telefono}
        onChange={(e) => onChange({ telefono: e.target.value })}
      />
      <TextField
        fullWidth
        disabled
        label="Correo electrónico"
        helperText="Es tu usuario para entrar. No se puede cambiar desde aquí."
        value={email}
      />
    </>
  );
}
