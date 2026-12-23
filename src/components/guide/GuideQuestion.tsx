import { useEffect, useRef } from 'react';
import { Box, Button, LinearProgress, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import type { GuideStep } from '../../types/guide';

interface Props {
  step: GuideStep;
  index: number;
  total: number;
  onAnswer: (value: string | number) => void;
  onBack: () => void;
}

export function GuideQuestion({ step, index, total, onAnswer, onBack }: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Al cambiar de pregunta, el teclado y el lector de pantalla van a la nueva.
  useEffect(() => {
    if (index > 0) titleRef.current?.focus();
  }, [index]);

  return (
    <Box>
      <LinearProgress
        variant="determinate"
        color="secondary"
        value={(index / total) * 100}
        aria-label="Avance de la guía"
        sx={{ height: 6, borderRadius: 3, mb: 4 }}
      />
      <Typography
        ref={titleRef}
        tabIndex={-1}
        variant="h4"
        component="h2"
        sx={{ outline: 'none' }}
      >
        {step.title}
      </Typography>
      {step.help && (
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {step.help}
        </Typography>
      )}
      <Stack spacing={1.5} sx={{ mt: 3 }}>
        {step.options.map((option) => (
          <Button
            key={option.value}
            variant="outlined"
            size="large"
            onClick={() => onAnswer(option.value)}
            sx={{
              justifyContent: 'flex-start',
              bgcolor: 'background.paper',
              borderRadius: 3,
              py: 1.75,
              px: 2.5,
            }}
          >
            {option.label}
          </Button>
        ))}
      </Stack>
      {index > 0 && (
        <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{ mt: 3 }}>
          Pregunta anterior
        </Button>
      )}
    </Box>
  );
}
