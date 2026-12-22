import { useEffect, useState } from 'react';
import { fetchShippingZones } from '../api/orders.api';
import type { CustomerFormState } from '../components/checkout/CheckoutCustomerStep';
import type { DeliveryFormState } from '../components/checkout/CheckoutDeliveryStep';
import type { ShippingZone, User } from '../types/models';
import { findZoneForCity } from '../utils/shipping';

/** Datos de entrega y del cliente, completados con el perfil guardado. */
export function useCheckoutForm(user: User | null) {
  const [zones, setZones] = useState<ShippingZone[]>([]);
  const [zonesError, setZonesError] = useState('');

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
    void fetchShippingZones()
      .then(setZones)
      .catch(() =>
        setZonesError('No pudimos cargar las zonas de envío. Recarga la página.'),
      );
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

  // La ciudad guardada en el perfil también necesita su zona de envío.
  useEffect(() => {
    if (delivery.id_zona_envio) return;
    const zone = findZoneForCity(zones, delivery.ciudad, delivery.provincia);
    if (zone) setDelivery((prev) => ({ ...prev, id_zona_envio: zone.id_zona }));
  }, [zones, delivery.id_zona_envio, delivery.ciudad, delivery.provincia]);

  return {
    zones,
    zonesError,
    zone: zones.find((z) => z.id_zona === delivery.id_zona_envio),
    delivery,
    setDelivery,
    customer,
    setCustomer,
  };
}
