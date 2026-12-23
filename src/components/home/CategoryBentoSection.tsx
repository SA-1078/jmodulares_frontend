import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Container,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import type { Category } from '../../types/models';
import { DISPLAY_FONT } from '../../theme/theme';
import { CategoryCarouselCard } from './CategoryCarouselCard';

interface CategoryBentoSectionProps {
  categories: Category[];
}

export function CategoryBentoSection({ categories }: CategoryBentoSectionProps) {
  const theme = useTheme();
  const isMd = useMediaQuery(theme.breakpoints.up('md'));
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));
  const visibleCount = isMd ? 4 : isSm ? 2 : 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = categories.length;
  const maxStart = Math.max(total - visibleCount, 0);

  useEffect(() => {
    setActiveIndex((prev) => (total === 0 ? 0 : prev % total));
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const slideOffset = useMemo(() => {
    if (total <= visibleCount) return 0;
    return Math.min(activeIndex, maxStart);
  }, [activeIndex, maxStart, total, visibleCount]);

  const handlePrev = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              color: 'secondary.main',
              fontWeight: 700,
              letterSpacing: '0.16em',
              fontSize: '0.72rem',
              mb: 0.75,
            }}
          >
            PARA CADA ESPACIO
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 500,
              fontSize: { xs: '2rem', md: '2.75rem' },
              lineHeight: 1.12,
              color: 'primary.main',
            }}
          >
            ¿Qué silla estás buscando hoy?
          </Typography>
        </Box>

        {total > 1 && (
          <Stack direction="row" spacing={1}>
            <IconButton
              aria-label="Categoría anterior"
              onClick={handlePrev}
              sx={{
                border: '1px solid var(--mui-palette-surface-outline)',
                color: 'primary.main',
                '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
              }}
            >
              <ArrowBackIcon fontSize="small" />
            </IconButton>
            <IconButton
              aria-label="Siguiente categoría"
              onClick={handleNext}
              sx={{
                border: '1px solid var(--mui-palette-surface-outline)',
                color: 'primary.main',
                '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
              }}
            >
              <ArrowForwardIcon fontSize="small" />
            </IconButton>
          </Stack>
        )}
      </Stack>

      {total > 0 && (
        <Box
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          sx={{ position: 'relative' }}
        >
          <Box sx={{ overflow: 'hidden', mx: -1.25, py: 1 }}>
            <Box
              sx={{
                display: 'flex',
                transform: `translateX(-${(slideOffset * 100) / visibleCount}%)`,
                transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {categories.map((cat, idx) => (
                <Box
                  key={cat.id_categoria}
                  sx={{
                    flex: `0 0 ${100 / visibleCount}%`,
                    px: 1.25,
                    boxSizing: 'border-box',
                  }}
                >
                  <CategoryCarouselCard
                    category={cat}
                    isActive={idx === activeIndex}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          {/* Puntitos dinámicos según el número de categorías existentes en BD */}
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            spacing={1}
            sx={{ mt: 3 }}
          >
            {categories.map((cat, idx) => {
              const active = idx === activeIndex;
              return (
                <Box
                  key={cat.id_categoria}
                  component="button"
                  type="button"
                  aria-label={`Ver categoría ${cat.nombre}`}
                  onClick={() => setActiveIndex(idx)}
                  sx={{
                    width: active ? 28 : 10,
                    height: 10,
                    borderRadius: 99,
                    border: 0,
                    p: 0,
                    cursor: 'pointer',
                    bgcolor: active ? '#D96B43' : 'surface.outline',
                    transition: 'width 0.3s ease, background-color 0.3s ease',
                    '&:hover': {
                      bgcolor: active ? '#D96B43' : 'text.secondary',
                    },
                  }}
                />
              );
            })}
          </Stack>
        </Box>
      )}

      <Box
        component={RouterLink}
        to="/tienda?enOferta=true"
        sx={{
          mt: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          p: { xs: 2.5, md: 3.5 },
          borderRadius: '20px',
          bgcolor: '#D94326',
          color: '#FAF5EC',
          textDecoration: 'none',
          transition: 'transform 0.2s ease',
          '&:hover': { transform: 'translateY(-3px)' },
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500, color: '#FAF5EC' }}
          >
            Ofertas y Packs de Oficina
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
            Aprovecha precios especiales en sillas seleccionadas y combos corporativos.
          </Typography>
        </Box>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: '1.5px solid #FAF5EC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <ArrowForwardIcon />
        </Box>
      </Box>
    </Container>
  );
}
