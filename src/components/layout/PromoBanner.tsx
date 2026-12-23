import { Box, Link, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';

export function PromoBanner({ text }: { text: string }) {
  return (
    <Box
      sx={{
        bgcolor: '#B8502C',
        color: '#FAF5EC',
        py: 0.8,
        px: 2,
        textAlign: 'center',
        fontSize: '0.82rem',
        fontWeight: 500,
        letterSpacing: '0.01em',
      }}
    >
      <Stack
        direction="row"
        spacing={1.25}
        justifyContent="center"
        alignItems="center"
        flexWrap="wrap"
        useFlexGap
      >
        <span>{text}</span>
        <Link
          component={RouterLink}
          to="/tienda"
          underline="always"
          sx={{
            color: '#FFFFFF',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.4,
          }}
        >
          Ver catálogo <ArrowForwardIcon sx={{ fontSize: 14 }} />
        </Link>
      </Stack>
    </Box>
  );
}
