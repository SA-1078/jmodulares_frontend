import { useEffect, useState } from 'react';
import { Autocomplete, Grid2 as Grid, TextField } from '@mui/material';
import { fetchShippingZones } from '../../api/orders.api';
import type { ShippingZone } from '../../types/models';
import type { ProfileFields } from '../../utils/accountProfile';
import { isFallbackZone } from '../../utils/shipping';

interface Props {
  values: ProfileFields;
  onChange: (patch: Partial<ProfileFields>) => void;
}

export function DeliveryFields({ values, onChange }: Props) {
  const [zones, setZones] = useState<ShippingZone[]>([]);

  // Solo son sugerencias: sin ellas se escribe la ciudad a mano.
  useEffect(() => {
    void fetchShippingZones()
      .then((all) => setZones(all.filter((zone) => !isFallbackZone(zone))))
      .catch(() => {});
  }, []);

  return (
    <>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Autocomplete
            freeSolo
            options={zones}
            getOptionLabel={(option) =>
              typeof option === 'string' ? option : option.ciudad
            }
            getOptionKey={(option) =>
              typeof option === 'string' ? option : option.id_zona
            }
            inputValue={values.ciudad}
            onInputChange={(_e, ciudad, reason) => {
              if (reason !== 'reset') onChange({ ciudad });
            }}
            onChange={(_e, option) => {
              if (option && typeof option !== 'string') {
                onChange({ ciudad: option.ciudad, provincia: option.provincia });
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Ciudad"
                inputProps={{ ...params.inputProps, maxLength: 100 }}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Provincia"
            autoComplete="address-level1"
            slotProps={{ htmlInput: { maxLength: 100 } }}
            value={values.provincia}
            onChange={(e) => onChange({ provincia: e.target.value })}
          />
        </Grid>
      </Grid>
      <TextField
        fullWidth
        multiline
        minRows={2}
        label="Dirección exacta y referencia"
        placeholder="Ej: Av. Amazonas N34-12 y Corea, edificio, piso..."
        autoComplete="street-address"
        slotProps={{ htmlInput: { maxLength: 400 } }}
        value={values.direccion_entrega}
        onChange={(e) => onChange({ direccion_entrega: e.target.value })}
      />
    </>
  );
}
