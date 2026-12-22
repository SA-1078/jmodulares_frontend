import { useEffect } from 'react';

/** Reserva sitio en móvil para que una barra fija no tape el pie ni WhatsApp. */
export function useBottomBarSpace(visible: boolean, height: number) {
  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    root.style.setProperty('--buy-bar-height', `${height}px`);
    return () => {
      root.style.removeProperty('--buy-bar-height');
    };
  }, [visible, height]);
}
