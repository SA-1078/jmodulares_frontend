import { useEffect, useState } from 'react';
import { Container, Grid2 as Grid, Stack, Typography } from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import { fetchProducts } from '../../api/catalog.api';
import { BusinessHero } from '../../components/business/BusinessHero';
import { QuoteForm } from '../../components/business/QuoteForm';
import { VolumePriceTable } from '../../components/business/VolumePriceTable';
import { SeoHead } from '../../components/seo/SeoHead';
import { useStoreConfig } from '../../context/StoreConfigContext';
import type { Product } from '../../types/models';
import { buildWhatsappLink } from '../../utils/whatsapp';

const BENEFITS = [
  {
    icon: <SellOutlinedIcon color="secondary" />,
    title: 'Precio por volumen',
    text: 'Mientras más sillas llevas, menos pagas por cada una.',
  },
  {
    icon: <ReceiptLongOutlinedIcon color="secondary" />,
    title: 'Comprobante con RUC',
    text: 'Emitimos el comprobante a nombre de tu empresa.',
  },
  {
    icon: <LocalShippingOutlinedIcon color="secondary" />,
    title: 'Entrega coordinada',
    text: 'Acordamos contigo la fecha y llegamos a todo el país.',
  },
];

export function BusinessPage() {
  const { config } = useStoreConfig();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Sin catálogo la página sigue sirviendo: el formulario no depende de él.
    void fetchProducts({ limit: 100, sort: 'nombre_asc' })
      .then((res) => setProducts(res.items))
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoHead
        title="Sillas para empresas y oficinas | JModulares"
        description="Cotiza sillas ergonómicas y ejecutivas por cantidad para tu empresa en Ecuador, con comprobante con RUC y entrega coordinada."
      />
      <BusinessHero
        whatsappHref={buildWhatsappLink(
          config.whatsapp_numero,
          'Hola, quiero cotizar sillas para mi empresa.',
        )}
      />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={3}>
              {BENEFITS.map((item) => (
                <Stack key={item.title} direction="row" spacing={2}>
                  {item.icon}
                  <div>
                    <Typography variant="h6" component="h2">
                      {item.title}
                    </Typography>
                    <Typography color="text.secondary">{item.text}</Typography>
                  </div>
                </Stack>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <QuoteForm models={products.map((p) => p.nombre)} />
          </Grid>
        </Grid>
        <VolumePriceTable products={products} />
      </Container>
    </>
  );
}
