import { Alert, Box, CircularProgress, Container, Typography } from '@mui/material';
import { EmptyList } from '../../components/catalog/EmptyList';
import { GuideQuestion } from '../../components/guide/GuideQuestion';
import { GuideResults } from '../../components/guide/GuideResults';
import { SeoHead } from '../../components/seo/SeoHead';
import { useChairGuide } from '../../hooks/useChairGuide';

export function ChairGuidePage() {
  const guide = useChairGuide();
  const { products, steps, index } = guide;
  const finished = index === steps.length;
  const noUses = products !== null && steps[0].options.length === 0;

  return (
    <Container
      maxWidth={finished ? 'lg' : 'sm'}
      sx={{ py: { xs: 4, md: 6 }, minHeight: '70vh' }}
    >
      <SeoHead
        title="¿Qué silla necesito? | JModulares"
        description="Responde unas preguntas sobre uso, horas sentado, peso y presupuesto, y te recomendamos la silla adecuada."
      />
      <Typography
        variant="h2"
        component="h1"
        sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 3 }}
      >
        ¿Qué silla necesito?
      </Typography>

      {guide.failed && (
        <Alert severity="error">
          No pudimos cargar las sillas. Recarga la página para intentarlo de
          nuevo.
        </Alert>
      )}
      {!guide.failed && !products && (
        <Box sx={{ py: 6, textAlign: 'center' }}>
          <CircularProgress color="secondary" />
        </Box>
      )}
      {noUses && (
        <EmptyList
          title="La guía no está disponible ahora"
          text="Mira el catálogo completo o escríbenos y te ayudamos."
        />
      )}
      {products && !noUses && !finished && (
        <GuideQuestion
          step={steps[index]}
          index={index}
          total={steps.length}
          onAnswer={(value) => guide.answer(steps[index], value)}
          onBack={guide.back}
        />
      )}
      {products && !noUses && finished && (
        <GuideResults
          products={products}
          answers={guide.answers}
          onBack={guide.back}
          onRestart={guide.restart}
        />
      )}
    </Container>
  );
}
