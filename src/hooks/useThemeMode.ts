import { useColorScheme } from '@mui/material/styles';

/** Tema elegido en este navegador; la primera visita es en claro. */
export function useThemeMode() {
  const { mode, setMode } = useColorScheme();
  const isDark = mode === 'dark';

  return {
    isDark,
    label: isDark ? 'Usar tema claro' : 'Usar tema oscuro',
    toggle: () => setMode(isDark ? 'light' : 'dark'),
  };
}
