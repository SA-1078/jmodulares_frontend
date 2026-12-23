import { Button, Chip, Stack } from '@mui/material';
import type { CatalogFilters } from '../../types/catalog';
import { getActiveFilters, NO_FILTERS } from '../../utils/catalogFilters';

interface Props {
  filters: CatalogFilters;
  onChange: (patch: Partial<CatalogFilters>) => void;
}

export function ActiveFilterChips({ filters, onChange }: Props) {
  const active = getActiveFilters(filters);
  if (active.length === 0) return null;

  return (
    <Stack
      direction="row"
      spacing={1}
      alignItems="center"
      flexWrap="wrap"
      useFlexGap
      sx={{ mb: 2.5 }}
    >
      {active.map((item) => (
        <Chip
          key={item.key}
          size="small"
          label={item.label}
          onDelete={() => onChange(item.clear)}
        />
      ))}
      <Button size="small" onClick={() => onChange(NO_FILTERS)}>
        Limpiar filtros
      </Button>
    </Stack>
  );
}
