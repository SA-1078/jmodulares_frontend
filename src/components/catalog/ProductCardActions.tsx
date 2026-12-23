import { IconButton, Stack, Tooltip } from '@mui/material';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import { useFavorites } from '../../hooks/useFavorites';
import type { Product } from '../../types/models';
import { cardActionSx } from '../../utils/cardActionSx';
import { compareList } from '../../utils/productLists';
import { useStoredIds } from '../../utils/storedList';
import { FavoriteIconButton } from '../favorites/FavoriteIconButton';

/** Comparar y, con sesión iniciada, guardar en favoritos. */
export function ProductCardActions({ product }: { product: Product }) {
  const id = product.id_producto;
  const favorites = useFavorites();
  const compareIds = useStoredIds(compareList);
  const isCompared = compareIds.includes(id);
  const compareFull = !isCompared && compareIds.length >= compareList.max;

  return (
    <Stack
      spacing={1}
      sx={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}
    >
      {favorites && <FavoriteIconButton list={favorites} product={product} />}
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
            sx={cardActionSx(isCompared)}
          >
            <CompareArrowsIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
    </Stack>
  );
}
