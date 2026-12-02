import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid2 as Grid,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  CheckoutAuthRequired,
  CheckoutCompletedCard,
} from '../../components/checkout/CheckoutStatusCard';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { ShippingZone } from '../../types/models';
import {
  calculateShippingApi,
  createOrderApi,
  createPayphoneLinkApi,
  createWhatsappOrderApi,
  fetchShippingZones,
} from '../../api/orders.api';
import {
  CheckoutDeliveryStep,
  DeliveryFormState,
} from '../../components/checkout/CheckoutDeliveryStep';
import {
  CheckoutCustomerStep,
  CustomerFormState,
} from '../../components/checkout/CheckoutCustomerStep';
import { CheckoutPaymentStep } from '../../components/checkout/CheckoutPaymentStep';
import { OrderSummarySidebar } from '../../components/checkout/OrderSummarySidebar';
import { SeoHead } from '../../components/seo/SeoHead';
import { getApiErrorMessage } from '../../api/http';

const STEPS = ['Entrega', 'Tus datos', 'Pago'];

export function CheckoutPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const { config } = useStoreConfig();

  const [step, setStep] = useState(0);
  const [zones, setZones] = useState<ShippingZone[]>([]);
  const [shippingCost, setShippingCost] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<
    'PAYPHONE' | 'WHATSAPP' | 'TRANSFERENCIA'
  >('PAYPHONE');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    codigo: string;
    descuento: number;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [completedInfo, setCompletedInfo] = useState<{
    codigo_orden: string;
    whatsappUrl?: string;
    metodo: string;
  } | null>(null);

  const [delivery, setDelivery] = useState<DeliveryFormState>({
    tipo_entrega: 'RETIRO_LOCAL',
    id_zona_envio: '',
    provincia: '',
    ciudad: '',
    direccion_entrega: '',
    referencia_direccion: '',
    fecha_entrega_preferida: '',
    horario_entrega: 'Mañana (09:00 - 13:00)',
    notas_pedido: '',
  });

  const [customer, setCustomer] = useState<CustomerFormState>({
    cliente_nombre: user?.nombre || '',
    cliente_email: user?.email || '',
    cliente_telefono: user?.telefono || '',
    cliente_tipo_id: 'CEDULA',
    cliente_identificacion: '',
    cliente_razon_social: '',
  });

  useEffect(() => {
    void fetchShippingZones().then(setZones);
  }, []);

  useEffect(() => {
    if (!user) return;
    setCustomer((prev) => ({
      ...prev,
      cliente_nombre: prev.cliente_nombre || user.nombre,
      cliente_email: prev.cliente_email || user.email,
      cliente_telefono: prev.cliente_telefono || user.telefono,
      cliente_tipo_id: prev.cliente_identificacion
        ? prev.cliente_tipo_id
        : user.tipo_identificacion || 'CEDULA',
      cliente_identificacion:
        prev.cliente_identificacion || user.identificacion || '',
      cliente_razon_social:
        prev.cliente_razon_social || user.razon_social || '',
    }));
    setDelivery((prev) => ({
      ...prev,
      provincia: prev.provincia || user.provincia || '',
      ciudad: prev.ciudad || user.ciudad || '',
      direccion_entrega: prev.direccion_entrega || user.direccion_entrega || '',
    }));
  }, [user]);

  useEffect(() => {
    if (delivery.tipo_entrega === 'RETIRO_LOCAL') {
      setShippingCost(0);
      return;
    }
    const baseNet = Math.max(subtotal - (appliedCoupon?.descuento || 0), 0);
    if (delivery.id_zona_envio) {
      void calculateShippingApi({
        tipo_entrega: 'DOMICILIO',
        id_zona: Number(delivery.id_zona_envio),
        subtotal: baseNet,
      })
        .then((res) => setShippingCost(res.costo_envio))
        .catch(() => {
          const z = zones.find((x) => x.id_zona === delivery.id_zona_envio);
          setShippingCost(
            baseNet >= Number(config.envio_gratis_desde || 150)
              ? 0
              : Number(z?.tarifa_base || 12),
          );
        });
    }
  }, [delivery.tipo_entrega, delivery.id_zona_envio, subtotal, appliedCoupon, zones, config.envio_gratis_desde]);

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
      codigo_cupon: appliedCoupon?.codigo,
      metodo_pago: paymentMethod,
      detalles: items.map((i) => ({
        id_variante: i.id_variante,
        cantidad: i.cantidad,
      })),
    };

    try {
      if (paymentMethod === 'WHATSAPP') {
        const res = await createWhatsappOrderApi(payload);
        clearCart();
        setCompletedInfo({
          codigo_orden: res.order.codigo_orden,
          whatsappUrl: res.whatsappUrl,
          metodo: 'WHATSAPP',
        });
        window.open(res.whatsappUrl, '_blank');
      } else if (paymentMethod === 'PAYPHONE') {
        const order = await createOrderApi(payload);
        const pay = await createPayphoneLinkApi({ id_venta: order.id_venta });
        clearCart();
        if (pay.paymentUrl.startsWith(window.location.origin)) {
          navigate(pay.paymentUrl.replace(window.location.origin, ''));
        } else {
          window.location.href = pay.paymentUrl;
        }
      } else {
        const order = await createOrderApi(payload);
        clearCart();
        setCompletedInfo({
          codigo_orden: order.codigo_orden,
          metodo: 'TRANSFERENCIA',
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
      />
    );
  }

  if (items.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Tu carrito está vacío
        </Typography>
        <Button component={RouterLink} to="/tienda" variant="contained" color="secondary">
          Explorar sillas
        </Button>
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

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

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
                subtotal={subtotal}
                appliedCoupon={appliedCoupon}
                onApplyCoupon={setAppliedCoupon}
                submitting={submitting}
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
              descuento={appliedCoupon?.descuento || 0}
              costoEnvio={shippingCost}
              ivaPorcentaje={Number(config.iva_porcentaje || 15)}
            />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
