import { TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';
import type { ProfileFields } from '../../utils/accountProfile';
import { getIdentificationError, ID_TYPES } from '../../utils/identification';

interface Props {
  values: ProfileFields;
  onChange: (patch: Partial<ProfileFields>) => void;
}

export function BillingFields({ values, onChange }: Props) {
  const type = values.tipo_identificacion;
  const error = getIdentificationError(type, values.identificacion);

  return (
    <>
      <ToggleButtonGroup
        exclusive
        fullWidth
        color="primary"
        aria-label="Tipo de documento"
        value={type}
        onChange={(_e, next: string | null) => {
          if (next) onChange({ tipo_identificacion: next });
        }}
      >
        {ID_TYPES.map((item) => (
          <ToggleButton
            key={item.value}
            value={item.value}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: '14px',
              '&.Mui-selected, &.Mui-selected:hover': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
              },
            }}
          >
            {item.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <TextField
        fullWidth
        label={ID_TYPES.find((item) => item.value === type)?.numberLabel}
        error={Boolean(error)}
        helperText={error}
        slotProps={{
          htmlInput: {
            maxLength: 30,
            inputMode: type === 'PASAPORTE' ? 'text' : 'numeric',
          },
        }}
        value={values.identificacion}
        onChange={(e) => onChange({ identificacion: e.target.value })}
      />
      {type === 'RUC' && (
        <TextField
          fullWidth
          label="Razón social"
          helperText="El nombre con el que está registrado el RUC."
          autoComplete="organization"
          slotProps={{ htmlInput: { maxLength: 160 } }}
          value={values.razon_social}
          onChange={(e) => onChange({ razon_social: e.target.value })}
        />
      )}
    </>
  );
}
