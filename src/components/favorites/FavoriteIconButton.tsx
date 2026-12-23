import { IconButton, Tooltip } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import type { Product } from '../../types/models';
import { cardActionSx } from '../../utils/cardActionSx';
import { type StoredList, useStoredIds } from '../../utils/storedList';

interface Props {
  list: StoredList;
  product: Product;
}

/** Corazón sobre la foto de la tarjeta. */
export function FavoriteIconButton({ list, product }: Props) {
  const id = product.id_producto;
  const isFavorite = useStoredIds(list).includes(id);

  return (
    <Tooltip
      placement="left"
      title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
    >
      <IconButton
        size="small"
        aria-pressed={isFavorite}
        aria-label={`Favorito: ${product.nombre}`}
        onClick={() => list.toggle(id)}
        sx={cardActionSx(isFavorite)}
      >
        {isFavorite ? (
          <FavoriteIcon fontSize="small" />
        ) : (
          <FavoriteBorderIcon fontSize="small" />
        )}
      </IconButton>
    </Tooltip>
  );
}
