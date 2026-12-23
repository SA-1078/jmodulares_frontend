import { Button } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { type StoredList, useStoredIds } from '../../utils/storedList';

interface Props {
  list: StoredList;
  productId: number;
}

/** Botón con texto de la ficha de producto. */
export function FavoriteButton({ list, productId }: Props) {
  const isFavorite = useStoredIds(list).includes(productId);

  return (
    <Button
      size="small"
      aria-pressed={isFavorite}
      startIcon={
        isFavorite ? <FavoriteIcon color="secondary" /> : <FavoriteBorderIcon />
      }
      onClick={() => list.toggle(productId)}
    >
      {isFavorite ? 'En favoritos' : 'Guardar'}
    </Button>
  );
}
