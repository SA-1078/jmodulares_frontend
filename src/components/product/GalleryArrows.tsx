import { IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface Props {
  count: number;
  index: number;
  onIndexChange: (index: number) => void;
}

export function GalleryArrows({ count, index, onIndexChange }: Props) {
  if (count < 2) return null;
  const sx = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    bgcolor: 'rgba(255, 255, 255, 0.9)',
    color: '#2C1A14',
    '&:hover': { bgcolor: '#FFFFFF' },
  } as const;

  return (
    <>
      <IconButton
        aria-label="Foto anterior"
        onClick={() => onIndexChange((index - 1 + count) % count)}
        sx={{ ...sx, left: { xs: 20, sm: 34 } }}
      >
        <ChevronLeftIcon />
      </IconButton>
      <IconButton
        aria-label="Foto siguiente"
        onClick={() => onIndexChange((index + 1) % count)}
        sx={{ ...sx, right: { xs: 20, sm: 34 } }}
      >
        <ChevronRightIcon />
      </IconButton>
    </>
  );
}
