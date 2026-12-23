import { Badge, IconButton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Link as RouterLink } from 'react-router-dom';
import { favorites } from '../../utils/productLists';
import { useStoredIds } from '../../utils/storedList';

/** En móvil no cabe en la barra: ahí se llega desde el menú. */
export function FavoritesLink() {
  const count = useStoredIds(favorites).length;

  return (
    <IconButton
      component={RouterLink}
      to="/favoritos"
      aria-label={`Favoritos (${count})`}
      sx={{
        display: { xs: 'none', sm: 'inline-flex' },
        color: '#FAF5EC',
        '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.1)' },
      }}
    >
      <Badge badgeContent={count} color="secondary">
        <FavoriteBorderIcon />
      </Badge>
    </IconButton>
  );
}
