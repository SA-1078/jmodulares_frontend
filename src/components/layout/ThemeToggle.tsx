import { IconButton, Tooltip } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import { useThemeMode } from '../../hooks/useThemeMode';

/** Va siempre sobre fondo marrón, por eso el icono es claro. */
export function ThemeToggle({ sx }: { sx?: SxProps<Theme> }) {
  const { isDark, label, toggle } = useThemeMode();

  return (
    <Tooltip title={label} placement="left">
      <IconButton
        onClick={toggle}
        aria-label={label}
        sx={[
          { color: '#FAF5EC', '&:hover': { bgcolor: 'rgba(250, 245, 236, 0.1)' } },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        {isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
      </IconButton>
    </Tooltip>
  );
}
