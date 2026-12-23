import { useEffect, useState } from 'react';
import { Box, Slider, Stack, Typography } from '@mui/material';

interface Props {
  min: number;
  max: number;
  value: [number | undefined, number | undefined];
  onChange: (min: number | undefined, max: number | undefined) => void;
}

export function PriceRangeFilter({ min, max, value, onChange }: Props) {
  const floor = Math.floor(min);
  const ceil = Math.ceil(max);
  const clamp = (n: number) => Math.min(Math.max(n, floor), ceil);
  const from = clamp(value[0] ?? floor);
  const to = clamp(value[1] ?? ceil);
  const [draft, setDraft] = useState<[number, number]>([from, to]);

  useEffect(() => {
    setDraft([from, to]);
  }, [from, to]);

  return (
    // El margen evita que los tiradores se salgan del panel.
    <Box sx={{ px: 1.25 }}>
      <Slider
        color="secondary"
        min={floor}
        max={ceil}
        value={draft}
        getAriaLabel={(i) => (i === 0 ? 'Precio mínimo' : 'Precio máximo')}
        getAriaValueText={(n) => `$${n}`}
        onChange={(_e, next) => setDraft(next as [number, number])}
        onChangeCommitted={(_e, next) => {
          const [low, high] = next as [number, number];
          // Un extremo sin mover no filtra, aunque luego cambien los precios.
          onChange(low > floor ? low : undefined, high < ceil ? high : undefined);
        }}
      />
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="body2">${draft[0]}</Typography>
        <Typography variant="body2">${draft[1]}</Typography>
      </Stack>
    </Box>
  );
}
