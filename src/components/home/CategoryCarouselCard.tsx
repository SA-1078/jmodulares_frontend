import { Box, Chip, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import type { Category } from '../../types/models';
import { resolveAssetUrl } from '../../api/http';
import { DISPLAY_FONT } from '../../theme/theme';

interface CategoryCarouselCardProps {
  category: Category;
  isActive: boolean;
}

export function CategoryCarouselCard({
  category,
  isActive,
}: CategoryCarouselCardProps) {
  return (
    <Box
      component={RouterLink}
      to={`/tienda?categoria=${category.slug}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: 335,
        borderRadius: '20px',
        overflow: 'hidden',
        bgcolor: category.color_fondo || '#E86F42',
        color: category.color_texto || '#2C1A14',
        textDecoration: 'none',
        boxShadow: isActive
          ? '0 16px 34px rgba(44, 26, 20, 0.18)'
          : '0 8px 22px rgba(44, 26, 20, 0.08)',
        outline: isActive
          ? '2px solid var(--mui-palette-surface-outline)'
          : '1px solid rgba(44, 26, 20, 0.06)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 20px 38px rgba(44, 26, 20, 0.2)',
        },
        '&:hover img': { transform: 'scale(1.06)' },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: 175,
          bgcolor: 'rgba(255, 255, 255, 0.16)',
          overflow: 'hidden',
        }}
      >
        {category.imagen_url && (
          <Box
            component="img"
            src={resolveAssetUrl(category.imagen_url)}
            alt={category.nombre}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.45s ease',
              display: 'block',
            }}
          />
        )}
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            right: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Chip
            size="small"
            label={`${category.totalProductos ?? 0} ${category.totalProductos === 1 ? 'modelo' : 'modelos'}`}
            sx={{
              bgcolor: 'rgba(44, 26, 20, 0.78)',
              color: '#FAF5EC',
              fontSize: '0.7rem',
              height: 24,
              backdropFilter: 'blur(4px)',
            }}
          />
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              bgcolor: 'rgba(250, 245, 236, 0.92)',
              color: '#2C1A14',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowForwardIcon sx={{ fontSize: 16 }} />
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          p: 2.5,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 600,
              lineHeight: 1.18,
              fontSize: '1.35rem',
              mb: 0.75,
            }}
          >
            {category.nombre}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              opacity: 0.9,
              lineHeight: 1.45,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {category.descripcion || 'Explora los modelos disponibles en esta línea.'}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
