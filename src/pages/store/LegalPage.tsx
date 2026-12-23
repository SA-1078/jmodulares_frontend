import { Box, Breadcrumbs, Container, Divider, Link, Paper, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { SeoHead } from '../../components/seo/SeoHead';
import {
  buildLegalDocument,
  type LegalDocType,
} from '../../components/legal/legalDefaults';
import { DISPLAY_FONT } from '../../theme/theme';

interface LegalPageProps {
  type: LegalDocType;
}

export function LegalPage({ type }: LegalPageProps) {
  const { config } = useStoreConfig();
  const doc = buildLegalDocument(type, config);
  const customText = config.politicas_legales?.[type]?.trim();

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <SeoHead
        title={`${doc.title} | ${config.nombre_tienda || 'JModulares'}`}
        description={doc.seoDescription}
      />

      <Breadcrumbs sx={{ mb: 2 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">
          Inicio
        </Link>
        <Typography color="text.primary">{doc.title}</Typography>
      </Breadcrumbs>

      <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 } }}>
        <Typography
          variant="overline"
          sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: '0.14em' }}
        >
          INFORMACIÓN LEGAL Y COMERCIAL
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 500,
            fontSize: { xs: '1.9rem', md: '2.5rem' },
            mt: 0.5,
            mb: 1,
          }}
        >
          {doc.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {doc.subtitle}
        </Typography>

        <Divider sx={{ mb: 3.5 }} />

        {customText ? (
          <Typography
            variant="body1"
            sx={{ whiteSpace: 'pre-line', lineHeight: 1.8, color: 'text.primary' }}
          >
            {customText}
          </Typography>
        ) : (
          <Stack spacing={3}>
            {doc.sections.map((section) => (
              <Box key={section.heading}>
                <Typography
                  variant="h6"
                  sx={{ fontFamily: DISPLAY_FONT, fontWeight: 600, mb: 0.75 }}
                >
                  {section.heading}
                </Typography>
                {section.body && (
                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                    {section.body}
                  </Typography>
                )}
                {section.items && (
                  <Box
                    component="ul"
                    sx={{ color: 'text.secondary', lineHeight: 1.75, pl: 2.5, my: 0.5 }}
                  >
                    {section.items.map((item) => (
                      <Box component="li" key={item} sx={{ mb: 0.75 }}>
                        {item}
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            ))}
          </Stack>
        )}
      </Paper>
    </Container>
  );
}
