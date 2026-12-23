import { Alert, Box, Button, Grid2 as Grid, Stack, Typography } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import type { GuideAnswers } from '../../types/guide';
import type { Product } from '../../types/models';
import { recommendChairs } from '../../utils/chairGuide';
import { compareList } from '../../utils/productLists';
import { ProductCard } from '../catalog/ProductCard';

interface Props {
  products: Product[];
  answers: GuideAnswers;
  onBack: () => void;
  onRestart: () => void;
}

export function GuideResults({ products, answers, onBack, onRestart }: Props) {
  const navigate = useNavigate();
  const { items, overBudget } = recommendChairs(products, answers);

  const compareAll = () => {
    compareList.replace(items.map(({ product }) => product.id_producto));
    navigate('/comparar');
  };

  return (
    <Box>
      <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
        {items.length === 0
          ? 'No tenemos una silla que cumpla todo'
          : items.length === 1
            ? 'Esta es la silla para ti'
            : 'Estas son las sillas para ti'}
      </Typography>
      {items.length === 0 && (
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Ninguna con stock soporta el peso que indicaste para ese uso.
          Escríbenos y buscamos una opción contigo.
        </Typography>
      )}
      {overBudget && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Ninguna entra en tu presupuesto. Estas son las de menor precio que
          sirven para lo que buscas.
        </Alert>
      )}
      <Grid container spacing={3}>
        {items.map(({ product, recommendation }) => (
          <Grid
            key={product.id_producto}
            size={{ xs: 12, sm: 6, md: 4 }}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <Box sx={{ flex: 1 }}>
              <ProductCard product={product} />
            </Box>
            <Stack
              component="ul"
              spacing={0.75}
              sx={{ m: 0, p: 0, listStyle: 'none', minHeight: { sm: 112 } }}
            >
              {recommendation.reasons.map((reason) => (
                <Stack key={reason} component="li" direction="row" spacing={1}>
                  <CheckIcon fontSize="small" sx={{ color: '#6B8E4E' }} />
                  <Typography variant="body2">{reason}</Typography>
                </Stack>
              ))}
              {recommendation.caution && (
                <Typography component="li" variant="body2" color="text.secondary">
                  {recommendation.caution}
                </Typography>
              )}
            </Stack>
          </Grid>
        ))}
      </Grid>
      <Stack
        direction="row"
        spacing={1.5}
        flexWrap="wrap"
        useFlexGap
        sx={{ mt: 4 }}
      >
        {items.length > 1 && (
          <Button variant="contained" color="secondary" onClick={compareAll}>
            Comparar estas sillas
          </Button>
        )}
        {items.length === 0 && (
          <Button
            variant="contained"
            color="secondary"
            component={RouterLink}
            to="/contacto"
          >
            Contacto
          </Button>
        )}
        <Button variant="outlined" onClick={onBack}>
          Pregunta anterior
        </Button>
        <Button onClick={onRestart}>Empezar de nuevo</Button>
      </Stack>
    </Box>
  );
}
