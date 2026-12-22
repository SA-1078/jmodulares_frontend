import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Abre cada página desde arriba; con Atrás se respeta la posición previa. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
}
