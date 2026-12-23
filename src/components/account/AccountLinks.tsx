import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import { Link as RouterLink } from 'react-router-dom';

const LINKS = [
  { label: 'Mis pedidos', to: '/mis-pedidos', icon: ReceiptLongOutlinedIcon },
  { label: 'Mis favoritos', to: '/favoritos', icon: FavoriteBorderIcon },
];

const TEXT_PROPS = { variant: 'body2', fontWeight: 600 } as const;

export function AccountLinks({ onLogout }: { onLogout: () => void }) {
  return (
    <Paper variant="outlined" sx={{ p: 1 }}>
      <List disablePadding>
        {LINKS.map(({ label, to, icon: Icon }) => (
          <ListItemButton
            key={to}
            component={RouterLink}
            to={to}
            sx={{ borderRadius: '12px' }}
          >
            <ListItemIcon sx={{ minWidth: 34 }}>
              <Icon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary={label} primaryTypographyProps={TEXT_PROPS} />
          </ListItemButton>
        ))}
        <ListItemButton
          onClick={onLogout}
          sx={{ borderRadius: '12px', color: 'surface.accentText' }}
        >
          <ListItemIcon sx={{ minWidth: 34, color: 'inherit' }}>
            <LogoutOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Cerrar sesión"
            primaryTypographyProps={TEXT_PROPS}
          />
        </ListItemButton>
      </List>
    </Paper>
  );
}
