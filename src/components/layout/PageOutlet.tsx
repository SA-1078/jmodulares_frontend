import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PageErrorBoundary } from './PageErrorBoundary';
import { PageLoader } from './PageLoader';

/** Hueco de la página dentro de un diseño; el menú sigue visible al cargar. */
export function PageOutlet() {
  const { pathname } = useLocation();

  return (
    <PageErrorBoundary resetKey={pathname}>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </PageErrorBoundary>
  );
}
