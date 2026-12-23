import { IconButton, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

interface Props {
  qty: number;
  max: number;
  onChange: (qty: number) => void;
}

export function ProductQuantityPicker({ qty, max, onChange }: Props) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 99,
        border: '1px solid var(--mui-palette-divider)',
        px: 1,
      }}
    >
      <IconButton
        size="small"
        aria-label="Quitar una unidad"
        disabled={qty <= 1}
        onClick={() => onChange(qty - 1)}
      >
        <RemoveIcon fontSize="small" />
      </IconButton>
      <Typography sx={{ px: 2, fontWeight: 700 }} aria-live="polite">
        {qty}
      </Typography>
      <IconButton
        size="small"
        aria-label="Añadir una unidad"
        disabled={qty >= max}
        onClick={() => onChange(qty + 1)}
      >
        <AddIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}
