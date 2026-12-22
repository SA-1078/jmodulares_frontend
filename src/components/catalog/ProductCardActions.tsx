import { IconButton, Stack, Tooltip } from '@mui/material';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import type { Product } from '../../types/models';
import { compareList, favorites } from '../../utils/productLists';
import { useStoredIds } from '../../utils/storedList';

const buttonSx = (active: boolean) => ({
  bgcolor: active ? '#2C1A14' : 'rgba(255, 255, 255, 0.94)',
  color: active ? '#F3C8A8' : '#2C1A14',
  boxShadow: '0 2px 8px rgba(44, 26, 20, 0.18)',
  '&:hover': { bgcolor: active ? '#4B3229' : '#FFFFFF' },
  '&.Mui-disabled': { bgcolor: 'rgba(255, 255, 255, 0.7)' },
});

/** Guardar y comparar, sobre la foto de la tarjeta. */
export function ProductCardActions({ product }: { product: Product }) {
  const id = product.id_producto;
  const compareIds = useStoredIds(compareList);
  const isFavorite = useStoredIds(favorites).includes(id);
  const isCompared = compareIds.includes(id);
  const compareFull = !isCompared && compareIds.length >= compareList.max;

  return (
    <Stack
      spacing={1}
      sx={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}
    >
      <Tooltip
        placement="left"
        title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      >
        <IconButton
          size="small"
          aria-pressed={isFavorite}
          aria-label={`Favorito: ${product.nombre}`}
          onClick={() => favorites.toggle(id)}
          sx={buttonSx(isFavorite)}
        >
          {isFavorite ? (
            <FavoriteIcon fontSize="small" />
          ) : (
            <FavoriteBorderIcon fontSize="small" />
          )}
        </IconButton>
      </Tooltip>
      <Tooltip
        placement="left"
        title={
          compareFull
            ? `Puedes comparar hasta ${compareList.max} sillas`
            : isCompared
              ? 'Quitar de la comparación'
              : 'Comparar'
        }
      >
        {/* Un botón desactivado no muestra el aviso por sí solo. */}
        <span>
          <IconButton
            size="small"
            disabled={compareFull}
            aria-pressed={isCompared}
            aria-label={`Comparar: ${product.nombre}`}
            onClick={() => compareList.toggle(id)}
            sx={buttonSx(isCompared)}
          >
            <CompareArrowsIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
    </Stack>
  );
}
