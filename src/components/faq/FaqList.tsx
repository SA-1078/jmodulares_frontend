import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Stack,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import type { Faq } from '../../types/faq';
import { groupFaqs } from '../../utils/faq';

export function FaqList({ faqs }: { faqs: Faq[] }) {
  const groups = groupFaqs(faqs);

  return (
    <Stack spacing={4}>
      {groups.map(({ categoria, items }) => (
        <Box key={categoria} component="section">
          {groups.length > 1 && (
            <Typography variant="h5" component="h2" sx={{ mb: 1.5 }}>
              {categoria}
            </Typography>
          )}
          {items.map((faq) => (
            <Accordion
              key={faq.id_faq}
              disableGutters
              elevation={0}
              sx={{
                border: '1px solid var(--mui-palette-divider)',
                '&:not(:last-of-type)': { borderBottom: 0 },
                '&::before': { display: 'none' },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={600}>{faq.pregunta}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography
                  color="text.secondary"
                  sx={{ lineHeight: 1.7, whiteSpace: 'pre-line' }}
                >
                  {faq.respuesta}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      ))}
    </Stack>
  );
}
