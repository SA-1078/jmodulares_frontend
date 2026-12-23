import {
  Box,
  Paper,
  Tab,
  Tabs,
  type Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ReceiptOutlinedIcon from '@mui/icons-material/ReceiptOutlined';
import {
  type AccountSection,
  isSectionComplete,
  type ProfileFields,
} from '../../utils/accountProfile';

const ITEMS = [
  { value: 'datos', label: 'Datos personales', icon: PersonOutlineOutlinedIcon },
  { value: 'facturacion', label: 'Facturación', icon: ReceiptOutlinedIcon },
  { value: 'entrega', label: 'Entrega', icon: LocalShippingOutlinedIcon },
  { value: 'seguridad', label: 'Contraseña', icon: LockOutlinedIcon },
] as const;

interface Props {
  section: AccountSection;
  saved: ProfileFields;
  onChange: (section: AccountSection) => void;
}

/** Menú lateral en escritorio y dos filas de pestañas en móvil. */
export function AccountNav({ section, saved, onChange }: Props) {
  const isDesktop = useMediaQuery((theme: Theme) => theme.breakpoints.up('md'));

  return (
    <Paper variant="outlined" sx={{ p: 1, overflow: 'hidden' }}>
      <Tabs
        value={section}
        onChange={(_e, value: AccountSection) => onChange(value)}
        orientation={isDesktop ? 'vertical' : 'horizontal'}
        aria-label="Secciones de tu cuenta"
        TabIndicatorProps={{ sx: { display: 'none' } }}
        sx={{ '& .MuiTabs-flexContainer': { flexWrap: { xs: 'wrap', md: 'nowrap' } } }}
      >
        {ITEMS.map(({ value, label, icon: Icon }) => (
          <Tab
            key={value}
            value={value}
            id={`cuenta-tab-${value}`}
            aria-controls="cuenta-panel"
            icon={<Icon fontSize="small" />}
            iconPosition="start"
            label={
              <Box>
                {label}
                {value !== 'seguridad' && !isSectionComplete(value, saved) && (
                  <Typography
                    variant="caption"
                    sx={{ display: 'block', color: 'surface.accentText' }}
                  >
                    Por completar
                  </Typography>
                )}
              </Box>
            }
            sx={{
              width: { xs: '50%', md: 'auto' },
              minHeight: 52,
              px: { xs: 1.25, md: 2 },
              fontSize: { xs: '0.8rem', md: '0.875rem' },
              maxWidth: 'none',
              justifyContent: 'flex-start',
              textAlign: 'left',
              textTransform: 'none',
              fontWeight: 600,
              gap: 0.75,
              borderRadius: '12px',
              '&.Mui-selected': { bgcolor: 'surface.tint', color: 'primary.main' },
            }}
          />
        ))}
      </Tabs>
    </Paper>
  );
}
