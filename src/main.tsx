import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { jmodularesTheme } from './theme/theme';
import { StoreConfigProvider } from './context/StoreConfigContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { App } from './App';
import { reloadOnStaleChunk } from './utils/staleChunk';

reloadOnStaleChunk();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider
      theme={jmodularesTheme}
      defaultMode="light"
      modeStorageKey="jm_tema"
      disableTransitionOnChange
    >
      <CssBaseline enableColorScheme />
      <StoreConfigProvider>
        <AuthProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </AuthProvider>
      </StoreConfigProvider>
    </ThemeProvider>
  </StrictMode>,
);
