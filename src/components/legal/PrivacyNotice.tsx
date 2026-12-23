import { Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

/** Aviso junto al botón de los formularios que piden datos personales. */
export function PrivacyNotice({ purpose }: { purpose: string }) {
  return (
    <Typography variant="caption" color="text.secondary" component="p">
      {purpose} Más información en la{' '}
      {/* En otra pestaña para no perder lo escrito. */}
      <Link
        component={RouterLink}
        to="/privacidad"
        target="_blank"
        rel="noreferrer"
        color="inherit"
      >
        Política de Privacidad
      </Link>
      .
    </Typography>
  );
}
