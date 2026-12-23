import { createTheme } from '@mui/material/styles';
import { darkPalette, lightPalette } from './palettes';

export const DISPLAY_FONT = '"Playfair Display", Georgia, serif';
export const SCRIPT_ACCENT_FONT =
  '"Cormorant Garamond", "Playfair Display", Georgia, serif';

export const jmodularesTheme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-tema' },
  colorSchemes: {
    light: { palette: lightPalette },
    dark: { palette: darkPalette },
  },
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    h1: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 500,
      letterSpacing: '-0.015em',
    },
    h2: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 500,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 500,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 500,
      letterSpacing: '-0.01em',
    },
    h5: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: 'none',
          fontWeight: 600,
          paddingInline: 22,
          paddingBlock: 9,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(44, 26, 20, 0.12)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 22,
          boxShadow: '0 8px 28px rgba(44, 26, 20, 0.06)',
          border: '1px solid var(--mui-palette-divider)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 20,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          backgroundColor: 'var(--mui-palette-surface-input)',
        },
      },
    },
  },
});
