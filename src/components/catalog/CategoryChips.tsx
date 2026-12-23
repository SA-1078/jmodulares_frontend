import { Box, Chip, Stack } from '@mui/material';
import type { Category } from '../../types/models';

interface Props {
  categories: Category[];
  selected: string;
  onSelect: (slug: string) => void;
}

export function CategoryChips({ categories, selected, onSelect }: Props) {
  const chipSx = (active: boolean) => ({
    flexShrink: 0,
    bgcolor: active ? 'primary.main' : 'background.paper',
    color: active ? 'primary.contrastText' : 'text.primary',
    border: '1px solid var(--mui-palette-divider)',
    px: 0.5,
    '&:hover': { bgcolor: active ? 'primary.light' : 'surface.tint' },
  });

  return (
    // En móvil se desplaza en una sola línea para no empujar los productos.
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      sx={{
        flexWrap: { xs: 'nowrap', md: 'wrap' },
        overflowX: { xs: 'auto', md: 'visible' },
        mx: { xs: -2, sm: 0 },
        px: { xs: 2, sm: 0 },
        pb: { xs: 0.5, md: 0 },
        scrollbarWidth: 'none',
      }}
    >
      <Chip
        label="Todas"
        clickable
        aria-pressed={selected === ''}
        onClick={() => onSelect('')}
        sx={chipSx(selected === '')}
      />
      {categories.map((cat) => (
        <Chip
          key={cat.id_categoria}
          clickable
          aria-pressed={selected === cat.slug}
          onClick={() => onSelect(cat.slug)}
          icon={
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                bgcolor: cat.color_fondo || '#D96B43',
                boxShadow: '0 0 0 1px var(--mui-palette-surface-outline)',
                ml: 1,
              }}
            />
          }
          label={
            cat.totalProductos !== undefined
              ? `${cat.nombre} (${cat.totalProductos})`
              : cat.nombre
          }
          sx={chipSx(selected === cat.slug)}
        />
      ))}
    </Stack>
  );
}
