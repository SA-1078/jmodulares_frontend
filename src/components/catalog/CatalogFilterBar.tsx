import {
  Box,
  Chip,
  FormControlLabel,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import type { Category } from '../../types/models';

interface CatalogFilterBarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  sort: string;
  onSortChange: (value: string) => void;
  onlyAvailable: boolean;
  onOnlyAvailableChange: (value: boolean) => void;
}

export function CatalogFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
  search,
  onSearchChange,
  sort,
  onSortChange,
  onlyAvailable,
  onOnlyAvailableChange,
}: CatalogFilterBarProps) {
  return (
    <Stack spacing={2.5} sx={{ mb: 4 }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', md: 'center' }}
        spacing={2}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Chip
            label="Todas"
            clickable
            onClick={() => onSelectCategory('')}
            sx={{
              bgcolor: selectedCategory === '' ? '#2C1A14' : '#FFFFFF',
              color: selectedCategory === '' ? '#FAF5EC' : '#231712',
              border: '1px solid #E2D5C5',
              px: 1,
            }}
          />
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <Chip
                key={cat.id_categoria}
                clickable
                onClick={() => onSelectCategory(cat.slug)}
                icon={
                  <Box
                    sx={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      bgcolor: cat.color_fondo || '#D96B43',
                      ml: 1,
                    }}
                  />
                }
                label={
                  cat.totalProductos !== undefined
                    ? `${cat.nombre} (${cat.totalProductos})`
                    : cat.nombre
                }
                sx={{
                  bgcolor: active ? '#2C1A14' : '#FFFFFF',
                  color: active ? '#FAF5EC' : '#231712',
                  border: '1px solid #E2D5C5',
                  px: 0.5,
                }}
              />
            );
          })}
        </Stack>

        <TextField
          size="small"
          placeholder="Buscar silla, malla, cuero, SKU..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{
            minWidth: { xs: '100%', md: 280 },
            '& .MuiOutlinedInput-root': { borderRadius: 999 },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={2}
      >
        <FormControlLabel
          control={
            <Switch
              checked={onlyAvailable}
              onChange={(e) => onOnlyAvailableChange(e.target.checked)}
              color="secondary"
            />
          }
          label="Solo sillas con stock inmediato"
        />

        <Select
          size="small"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          sx={{ minWidth: { xs: '100%', sm: 210 }, borderRadius: 999, bgcolor: '#FFFFFF' }}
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
