import type { ReactNode } from 'react';
import { Box, FormControlLabel, Stack, Switch, Typography } from '@mui/material';
import type { CatalogFacets, CatalogFilters } from '../../types/catalog';
import { OptionChips } from './OptionChips';
import { PriceRangeFilter } from './PriceRangeFilter';

interface Props {
  facets: CatalogFacets | null;
  filters: CatalogFilters;
  onChange: (patch: Partial<CatalogFilters>) => void;
}

export function CatalogFiltersPanel({ facets, filters, onChange }: Props) {
  // Lo elegido sigue visible aunque la categoría actual no lo tenga.
  const colors = (facets?.colores ?? []).map((c) => ({
    value: c.nombre,
    hex: c.hex,
  }));
  if (filters.color && !colors.some((c) => c.value === filters.color)) {
    colors.push({ value: filters.color, hex: 'transparent' });
  }
  const materials = [
    ...new Set([
      ...(facets?.materiales ?? []),
      ...(filters.material ? [filters.material] : []),
    ]),
  ].map((value) => ({ value }));

  const sections: Array<{ title: string; content: ReactNode }> = [];
  if (facets && Math.ceil(facets.precio.max) > Math.floor(facets.precio.min)) {
    sections.push({
      title: 'Precio',
      content: (
        <PriceRangeFilter
          min={facets.precio.min}
          max={facets.precio.max}
          value={[filters.minPrecio, filters.maxPrecio]}
          onChange={(minPrecio, maxPrecio) =>
            onChange({ minPrecio, maxPrecio })
          }
        />
      ),
    });
  }
  if (colors.length > 0) {
    sections.push({
      title: 'Color',
      content: (
        <OptionChips
          options={colors}
          selected={filters.color}
          onSelect={(color) => onChange({ color })}
        />
      ),
    });
  }
  if (materials.length > 0) {
    sections.push({
      title: 'Material',
      content: (
        <OptionChips
          options={materials}
          selected={filters.material}
          onSelect={(material) => onChange({ material })}
        />
      ),
    });
  }

  return (
    <Stack spacing={3}>
      {sections.map((section) => (
        <Box key={section.title}>
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.25 }}>
            {section.title}
          </Typography>
          {section.content}
        </Box>
      ))}
      <Box>
        <FormControlLabel
          control={
            <Switch
              color="secondary"
              checked={filters.disponibles}
              onChange={(e) => onChange({ disponibles: e.target.checked })}
            />
          }
          label="Solo con stock"
        />
        <FormControlLabel
          control={
            <Switch
              color="secondary"
              checked={filters.ofertas}
              onChange={(e) => onChange({ ofertas: e.target.checked })}
            />
          }
          label="Solo en oferta"
        />
      </Box>
    </Stack>
  );
}
