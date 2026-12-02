import { createTheme } from '@mui/material/styles';

export const DISPLAY_FONT = '"Playfair Display", Georgia, serif';
export const SCRIPT_ACCENT_FONT =
  '"Cormorant Garamond", "Playfair Display", Georgia, serif';

export const jmodularesTheme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#FAF5EC',
      paper: '#FFFFFF',
    },
    primary: {
      main: '#2C1A14',
      light: '#4B3229',
      dark: '#1B0F0B',
      contrastText: '#FAF5EC',
    },
    secondary: {
      main: '#D96B43',
      light: '#E98B68',
      dark: '#B8502C',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#25A35A',
    },
    text: {
      primary: '#231712',
      secondary: '#6D5C54',
    },
    divider: '#EADFD1',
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
          border: '1px solid #EFE4D6',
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
          backgroundColor: '#FFFFFF',
        },
      },
    },
  },
});
