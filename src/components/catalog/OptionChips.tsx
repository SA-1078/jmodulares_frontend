import { Box, Chip, Stack } from '@mui/material';

interface Props {
  options: Array<{ value: string; hex?: string }>;
  selected: string;
  onSelect: (value: string) => void;
}

/** Opciones de elección única; pulsar la elegida la quita. */
export function OptionChips({ options, selected, onSelect }: Props) {
  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {options.map(({ value, hex }) => {
        const active = value === selected;
        return (
          <Chip
            key={value}
            clickable
            aria-pressed={active}
            label={value}
            color={active ? 'primary' : 'default'}
            variant={active ? 'filled' : 'outlined'}
            onClick={() => onSelect(active ? '' : value)}
            icon={
              hex ? (
                <Box
                  sx={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    bgcolor: hex,
                    border: '1px solid var(--mui-palette-surface-outline)',
                  }}
                />
              ) : undefined
            }
            sx={{ maxWidth: '100%' }}
          />
        );
      })}
    </Stack>
  );
}
