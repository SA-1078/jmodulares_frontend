import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  CircularProgress,
  Container,
  Pagination,
  Stack,
  Typography,
} from '@mui/material';
import { fetchCategories, fetchProducts } from '../../api/catalog.api';
import { SeoHead } from '../../components/seo/SeoHead';
import { CatalogFilterBar } from '../../components/catalog/CatalogFilterBar';
import { ProductCard } from '../../components/catalog/ProductCard';
import { CorporateVolumeBanner } from '../../components/home/CorporateVolumeBanner';
import type { Category, Product } from '../../types/models';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const selectedCategory = searchParams.get('categoria') || '';
  const enOferta =
    searchParams.get('enOferta') || searchParams.get('ofertas') || '';
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [sort, setSort] = useState('recientes');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    void fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProducts({
      page,
      limit: 12,
      categoriaSlug: selectedCategory || undefined,
      search: search.trim() || undefined,
      enOferta: enOferta || undefined,
      soloDisponibles: onlyAvailable ? 'true' : undefined,
      sort,
    })
      .then((res) => {
        if (!active) return;
        setProducts(res.items || []);
        setTotalItems(res.meta?.totalItems || res.items?.length || 0);
        setTotalPages(res.meta?.totalPages || 1);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, selectedCategory, search, sort, onlyAvailable, enOferta]);

  function handleSelectCategory(slug: string) {
    setPage(1);
    const next = new URLSearchParams(searchParams);
    if (slug) next.set('categoria', slug);
    else next.delete('categoria');
    next.delete('enOferta');
    next.delete('ofertas');
    setSearchParams(next);
  }

  return (
    <>
      <SeoHead
        title="Catálogo de Sillas | JModulares Ecuador"
        description="Filtra sillas ergonómicas, ejecutivas, de oficina, gamer y de comedor por color, material y precio."
      />

      <Box sx={{ bgcolor: '#2C1A14', color: '#FAF5EC', py: { xs: 5, md: 6 } }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: '#F3C8A8', fontWeight: 700 }}>
            NUESTRA VITRINA
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 1 }}
          >
            La tienda de sillas
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(250,245,236,0.82)', maxWidth: 520 }}>
            Elige por categoría, color o ergonomía. Envío seguro a todo el Ecuador o retiro en local.
          </Typography>
          <Typography
            variant="caption"
            sx={{ display: 'block', mt: 2, letterSpacing: '0.12em', color: '#F3C8A8' }}
          >
            {totalItems} SILLAS DISPONIBLES
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <CatalogFilterBar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          search={search}
          onSearchChange={(val) => {
            setPage(1);
            setSearch(val);
          }}
          sort={sort}
          onSortChange={setSort}
          onlyAvailable={onlyAvailable}
          onOnlyAvailableChange={(val) => {
            setPage(1);
            setOnlyAvailable(val);
          }}
        />

        {loading ? (
          <Stack alignItems="center" sx={{ py: 8 }}>
            <CircularProgress color="secondary" />
          </Stack>
        ) : products.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" sx={{ mb: 1 }}>
              No encontramos sillas con esos filtros
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Intenta cambiar la categoría o limpiar el término de búsqueda.
            </Typography>
          </Box>
        ) : (
          <>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(4, 1fr)',
                },
                gap: 2.5,
              }}
            >
              {products.map((chair) => (
                <ProductCard key={chair.id_producto} product={chair} />
              ))}
            </Box>

            {totalPages > 1 && (
              <Stack alignItems="center" sx={{ mt: 5 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_e, val) => setPage(val)}
                  color="primary"
                />
              </Stack>
            )}
          </>
        )}
      </Container>

      <CorporateVolumeBanner />
    </>
  );
}
