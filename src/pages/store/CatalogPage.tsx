import { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Container, Link, Paper, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { fetchCategories } from '../../api/catalog.api';
import { ActiveFilterChips } from '../../components/catalog/ActiveFilterChips';
import { CatalogFiltersDrawer } from '../../components/catalog/CatalogFiltersDrawer';
import { CatalogFiltersPanel } from '../../components/catalog/CatalogFiltersPanel';
import { CatalogResults } from '../../components/catalog/CatalogResults';
import { CatalogToolbar } from '../../components/catalog/CatalogToolbar';
import { CategoryChips } from '../../components/catalog/CategoryChips';
import { CorporateVolumeBanner } from '../../components/home/CorporateVolumeBanner';
import { SeoHead } from '../../components/seo/SeoHead';
import { useCatalogFacets } from '../../hooks/useCatalogFacets';
import { useCatalogFilters } from '../../hooks/useCatalogFilters';
import { useCatalogProducts } from '../../hooks/useCatalogProducts';
import type { Category } from '../../types/models';
import { NO_FILTERS } from '../../utils/catalogFilters';

export function CatalogPage() {
  const { filters, updateFilters } = useCatalogFilters();
  const facets = useCatalogFacets(filters.categoria);
  const { products, totalItems, totalPages, loading, failed } =
    useCatalogProducts(filters);
  const [categories, setCategories] = useState<Category[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void fetchCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  const handleSearch = useCallback(
    (search: string) => updateFilters({ search }, { replace: true }),
    [updateFilters],
  );

  const filtersPanel = (
    <CatalogFiltersPanel
      facets={facets}
      filters={filters}
      onChange={updateFilters}
    />
  );

  return (
    <>
      <SeoHead
        title="Catálogo de Sillas | JModulares Ecuador"
        description="Filtra sillas ergonómicas, ejecutivas, de oficina, gamer y de comedor por color, material y precio."
      />

      <Box
        sx={{ bgcolor: 'surface.brand', color: '#FAF5EC', py: { xs: 3, md: 6 } }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            component="h1"
            sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1 }}
          >
            La tienda de sillas
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'rgba(250,245,236,0.82)', maxWidth: 520 }}
          >
            Elige por precio, color o material. Envío a todo el Ecuador o retiro
            en local.{' '}
            <Link component={RouterLink} to="/elegir-silla" color="inherit">
              ¿No sabes cuál elegir?
            </Link>
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 2.5, md: 5 } }}>
        <CategoryChips
          categories={categories}
          selected={filters.categoria}
          onSelect={(categoria) => updateFilters({ categoria })}
        />
        <CatalogToolbar
          filters={filters}
          onSearch={handleSearch}
          onSortChange={(sort) => updateFilters({ sort })}
          onOpenFilters={() => setDrawerOpen(true)}
        />

        <Box
          ref={resultsRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '250px minmax(0, 1fr)' },
            gap: 3,
            alignItems: 'start',
            scrollMarginTop: 90,
          }}
        >
          <Paper
            component="aside"
            aria-label="Filtros"
            variant="outlined"
            sx={{ display: { xs: 'none', md: 'block' }, p: 2.5 }}
          >
            {filtersPanel}
          </Paper>
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              aria-live="polite"
              sx={{ mb: 1.5 }}
            >
              {loading
                ? 'Buscando sillas...'
                : `${totalItems} ${totalItems === 1 ? 'silla' : 'sillas'}`}
            </Typography>
            <ActiveFilterChips filters={filters} onChange={updateFilters} />
            <CatalogResults
              products={products}
              loading={loading}
              failed={failed}
              page={filters.pagina}
              totalPages={totalPages}
              onPageChange={(pagina) => {
                updateFilters({ pagina });
                resultsRef.current?.scrollIntoView();
              }}
              onClear={() => updateFilters({ ...NO_FILTERS, categoria: '' })}
            />
          </Box>
        </Box>
      </Container>

      <CatalogFiltersDrawer
        open={drawerOpen}
        resultCount={totalItems}
        loading={loading}
        onClose={() => setDrawerOpen(false)}
        onClear={() => updateFilters(NO_FILTERS)}
      >
        {filtersPanel}
      </CatalogFiltersDrawer>

      <CorporateVolumeBanner />
    </>
  );
}
