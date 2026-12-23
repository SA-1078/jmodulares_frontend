import { Button, Stack } from '@mui/material';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Link as RouterLink } from 'react-router-dom';
import type { Product } from '../../types/models';
import { compareList, favorites } from '../../utils/productLists';
import { useStoredIds } from '../../utils/storedList';

export function ProductListActions({ product }: { product: Product }) {
  const id = product.id_producto;
  const isFavorite = useStoredIds(favorites).includes(id);
  const compareIds = useStoredIds(compareList);
  const isCompared = compareIds.includes(id);
  const compareFull = !isCompared && compareIds.length >= compareList.max;

  return (
    <Stack
      direction="row"
      spacing={1}
      flexWrap="wrap"
      useFlexGap
      sx={{ mt: 2 }}
    >
      <Button
        size="small"
        aria-pressed={isFavorite}
        startIcon={
          isFavorite ? (
            <FavoriteIcon color="secondary" />
          ) : (
            <FavoriteBorderIcon />
          )
        }
        onClick={() => favorites.toggle(id)}
      >
        {isFavorite ? 'En favoritos' : 'Guardar'}
      </Button>
      <Button
        size="small"
        aria-pressed={isCompared}
        disabled={compareFull}
        startIcon={<CompareArrowsIcon />}
        onClick={() => compareList.toggle(id)}
      >
        {isCompared ? 'Quitar de comparar' : 'Comparar'}
      </Button>
      {compareIds.length > 0 && (
        <Button size="small" component={RouterLink} to="/comparar">
          Ver comparación ({compareIds.length})
        </Button>
      )}
    </Stack>
  );
}
