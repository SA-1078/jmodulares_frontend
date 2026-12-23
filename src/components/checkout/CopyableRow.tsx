import { useState } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

interface Props {
  label: string;
  value: string;
  /** Texto que se copia, si es distinto del que se muestra. */
  copyValue?: string;
}

export function CopyableRow({ label, value, copyValue = value }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    window.setTimeout(() => setStatus('idle'), 2000);
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      spacing={1}
      sx={{ py: 0.75, borderBottom: '1px dashed var(--mui-palette-divider)' }}
    >
      <Box sx={{ minWidth: 0, textAlign: 'left' }}>
        <Typography variant="caption" color="text.secondary" display="block">
          {label}
        </Typography>
        <Typography fontWeight={700} sx={{ overflowWrap: 'anywhere' }}>
          {value}
        </Typography>
      </Box>
      <Button
        size="small"
        aria-label={`Copiar ${label}`}
        startIcon={status === 'copied' ? <CheckIcon /> : <ContentCopyIcon />}
        onClick={() => void copy()}
        sx={{ flexShrink: 0, px: 1 }}
      >
        {{ idle: 'Copiar', copied: 'Copiado', failed: 'No se pudo' }[status]}
      </Button>
    </Stack>
  );
}
