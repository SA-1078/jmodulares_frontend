import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid2 as Grid,
  Link,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { CartNotices } from '../../components/checkout/CartNotices';
import { CheckoutAuthRequired } from '../../components/checkout/CheckoutAuthRequired';
import { CheckoutCompletedCard } from '../../components/checkout/CheckoutCompletedCard';
import { CheckoutPayphoneCard } from '../../components/checkout/CheckoutPayphoneCard';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import type { Order } from '../../types/models';
import {
  createOrderApi,
  createWhatsappOrderApi,
} from '../../api/orders.api';
import { CheckoutDeliveryStep } from '../../components/checkout/CheckoutDeliveryStep';
import { CheckoutCustomerStep } from '../../components/checkout/CheckoutCustomerStep';
import { CheckoutPaymentStep } from '../../components/checkout/CheckoutPaymentStep';
import { OrderSummarySidebar } from '../../components/checkout/OrderSummarySidebar';
import { SeoHead } from '../../components/seo/SeoHead';
import { useCoupon } from '../../hooks/useCoupon';
import { useCheckoutForm } from '../../hooks/useCheckoutForm';
import { useShippingQuote } from '../../hooks/useShippingQuote';
import { usePayphonePayment } from '../../hooks/usePayphonePayment';
import { getApiErrorMessage } from '../../api/http';
import { getCartWeightKg } from '../../utils/shipping';

const STEPS = ['Entrega', 'Tus datos', 'Pago'];

export function CheckoutPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { items, subtotal, clearCart, syncCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const { config } = useStoreConfig();
  const { zones, zonesError, zone, delivery, setDelivery, customer, setCustomer } =
    useCheckoutForm(user);

  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<
    'PAYPHONE' | 'WHATSAPP' | 'TRANSFERENCIA'
  >('PAYPHONE');
  const coupon = useCoupon(subtotal);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [completedInfo, setCompletedInfo] = useState<{
    codigo_orden: string;
    whatsappUrl?: string;
    transferTotal?: number;
    venceEn?: string | null;
  } | null>(null);

  const { paying, payError, pay } = usePayphonePayment();
  const [payphoneOrder, setPayphoneOrder] = useState<Order | null>(null);

  const shippingCost = useShippingQuote({
    tipoEntrega: delivery.tipo_entrega,
    zone,
    subtotalNeto: Math.max(subtotal - (coupon.applied?.descuento || 0), 0),
    pesoKg: getCartWeightKg(items),
    envioGratisDesde: Number(config.envio_gratis_desde || 0),
  });

  useEffect(() => {
    void syncCart().catch(() => {});
  }, [syncCart]);

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    const payload = {
      ...customer,
      cliente_razon_social: customer.cliente_razon_social || undefined,
      cliente_identificacion: customer.cliente_identificacion || undefined,
      tipo_entrega: delivery.tipo_entrega,
      id_zona_envio: delivery.id_zona_envio ? Number(delivery.id_zona_envio) : undefined,
      provincia: delivery.provincia || undefined,
      ciudad: delivery.ciudad || undefined,
      direccion_entrega: delivery.direccion_entrega || undefined,
      referencia_direccion: delivery.referencia_direccion || undefined,
      fecha_entrega_preferida: delivery.fecha_entrega_preferida || undefined,
      horario_entrega: delivery.horario_entrega || undefined,
      notas_pedido: delivery.notas_pedido || undefined,
      codigo_cupon: coupon.applied?.codigo,
      metodo_pago: paymentMethod,
      detalles: items.map((i) => ({
        id_variante: i.id_variante,
        cantidad: i.cantidad,
      })),
    };

    try {
      // El servidor cobra el precio actual: si cambió, el cliente debe verlo antes.
      if (await syncCart()) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (paymentMethod === 'WHATSAPP') {
        const res = await createWhatsappOrderApi(payload);
        clearCart();
        setCompletedInfo({
          codigo_orden: res.order.codigo_orden,
          whatsappUrl: res.whatsappUrl,
        });
        window.open(res.whatsappUrl, '_blank');
      } else if (paymentMethod === 'PAYPHONE') {
        const order = await createOrderApi(payload);
        // Desde aquí el pedido existe: un fallo del enlace no debe crear otro.
        setPayphoneOrder(order);
        clearCart();
        await pay(order.id_venta);
      } else {
        const order = await createOrderApi(payload);
        clearCart();
        setCompletedInfo({
          codigo_orden: order.codigo_orden,
          transferTotal: Number(order.total),
          venceEn: order.vence_en,
        });
      }
    } catch (err: unknown) {
      setError(
        getApiErrorMessage(
          err,
          'No se pudo procesar tu pedido. Verifica el stock e inténtalo de nuevo.',
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress color="secondary" />
      </Container>
    );
  }

  if (!user) {
    return <CheckoutAuthRequired />;
  }

  if (completedInfo) {
    return (
      <CheckoutCompletedCard
        codigoOrden={completedInfo.codigo_orden}
        whatsappUrl={completedInfo.whatsappUrl}
        transferTotal={completedInfo.transferTotal}
        venceEn={completedInfo.venceEn}
      />
    );
  }

  if (payphoneOrder) {
    return (
      <CheckoutPayphoneCard
        codigoOrden={payphoneOrder.codigo_orden}
        loading={paying}
        error={payError}
        onRetry={() => void pay(payphoneOrder.id_venta)}
      />
    );
  }

  if (items.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <CartNotices />
        <Typography variant="h4" sx={{ mb: 2 }}>
          Tu carrito está vacío
        </Typography>
        <Button component={RouterLink} to="/tienda" variant="contained" color="secondary">
          Explorar sillas
        </Button>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
          ¿Dejaste un pago a medias?{' '}
          <Link component={RouterLink} to="/mis-pedidos">
            Complétalo desde Mis pedidos
          </Link>
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 } }}>
      <SeoHead
        title="Finaliza tu pedido | JModulares"
        description="Completa tu compra de sillas con Payphone o WhatsApp."
      />

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ md: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', sm: '2.25rem' } }}>
          Finaliza tu pedido
        </Typography>
        <Stepper
          activeStep={step}
          alternativeLabel={isMobile}
          sx={{ minWidth: { md: 360 } }}
        >
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Stack>

      {(error || zonesError) && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || zonesError}
        </Alert>
      )}

      <CartNotices />

      <Grid container spacing={{ xs: 3, md: 4 }}>
        <Grid size={{ xs: 12, md: 7.5 }}>
          <Paper variant="outlined" sx={{ p: { xs: 2.25, sm: 3, md: 4 }, borderRadius: 5 }}>
            {step === 0 && (
              <CheckoutDeliveryStep
                value={delivery}
                zones={zones}
                onChange={setDelivery}
                onNext={() => setStep(1)}
              />
            )}
            {step === 1 && (
              <CheckoutCustomerStep
                value={customer}
                onChange={setCustomer}
                onBack={() => setStep(0)}
                onNext={() => setStep(2)}
              />
            )}
            {step === 2 && (
              <CheckoutPaymentStep
                paymentMethod={paymentMethod}
                onSelectPayment={setPaymentMethod}
                submitting={submitting}
                recalculating={coupon.validating}
                onBack={() => setStep(1)}
                onSubmit={handleSubmit}
              />
            )}
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4.5 }}>
          <Box>
            <OrderSummarySidebar
              items={items}
              subtotal={subtotal}
              coupon={coupon}
              costoEnvio={shippingCost}
              ivaPorcentaje={Number(config.iva_porcentaje ?? 15)}
            />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
