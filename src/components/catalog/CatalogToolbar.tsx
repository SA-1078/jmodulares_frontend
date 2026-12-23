import { Badge, Button, MenuItem, Select, Stack } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import type { CatalogFilters } from '../../types/catalog';
import { getActiveFilters } from '../../utils/catalogFilters';
import { CatalogSearchField } from './CatalogSearchField';

interface Props {
  filters: CatalogFilters;
  onSearch: (search: string) => void;
  onSortChange: (sort: string) => void;
  onOpenFilters: () => void;
}

export function CatalogToolbar({
  filters,
  onSearch,
  onSortChange,
  onOpenFilters,
}: Props) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={1.5}
      sx={{ mt: 2, mb: 2.5 }}
    >
      <CatalogSearchField value={filters.search} onChange={onSearch} />
      <Stack direction="row" spacing={1.5}>
        <Badge
          badgeContent={getActiveFilters(filters).length}
          color="secondary"
          sx={{ display: { md: 'none' }, flexShrink: 0 }}
        >
          <Button
            variant="outlined"
            startIcon={<TuneIcon />}
            onClick={onOpenFilters}
            sx={{ bgcolor: 'background.paper' }}
          >
            Filtros
          </Button>
        </Badge>
        <Select
          size="small"
          value={filters.sort}
          onChange={(e) => onSortChange(e.target.value)}
          inputProps={{ 'aria-label': 'Ordenar por' }}
          sx={{
            flex: 1,
            minWidth: { xs: 0, md: 220 },
            borderRadius: 999,
            bgcolor: 'background.paper',
          }}
        >
          <MenuItem value="recientes">Destacadas y recientes</MenuItem>
          <MenuItem value="precio_asc">Precio: menor a mayor</MenuItem>
          <MenuItem value="precio_desc">Precio: mayor a menor</MenuItem>
          <MenuItem value="nombre_asc">Nombre: A - Z</MenuItem>
        </Select>
      </Stack>
    </Stack>
  );
}
