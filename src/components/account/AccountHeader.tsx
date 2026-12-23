import { Avatar, Box, Stack, Typography } from '@mui/material';
import type { User } from '../../types/models';
import { getInitials } from '../../utils/initials';

function getMemberSince(date?: string): string {
  if (!date) return '';
  const month = new Date(date).toLocaleDateString('es-EC', {
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Guayaquil',
  });
  return `Cliente desde ${month}`;
}

export function AccountHeader({ user }: { user: User }) {
  const since = user.rol === 'cliente' ? getMemberSince(user.fecha_registro) : '';

  return (
    <Stack
      direction="row"
      spacing={{ xs: 2, md: 3 }}
      alignItems="center"
      sx={{ mb: { xs: 3, md: 5 } }}
    >
      <Avatar
        aria-hidden
        sx={{
          width: { xs: 56, md: 76 },
          height: { xs: 56, md: 76 },
          bgcolor: 'secondary.main',
          fontSize: { xs: '1.2rem', md: '1.6rem' },
          fontWeight: 700,
        }}
      >
        {getInitials(user.nombre)}
      </Avatar>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' } }}
        >
          Mi cuenta
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ overflowWrap: 'anywhere' }}
        >
          {user.email}
        </Typography>
        {since && (
          <Typography variant="body2" color="text.secondary">
            {since}
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
