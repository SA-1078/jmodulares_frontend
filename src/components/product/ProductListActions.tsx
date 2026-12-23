import { Button, Stack } from '@mui/material';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import { Link as RouterLink } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavorites';
import type { Product } from '../../types/models';
import { compareList } from '../../utils/productLists';
import { useStoredIds } from '../../utils/storedList';
import { FavoriteButton } from '../favorites/FavoriteButton';

export function ProductListActions({ product }: { product: Product }) {
  const id = product.id_producto;
  const favorites = useFavorites();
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
      {favorites && <FavoriteButton list={favorites} productId={id} />}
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
