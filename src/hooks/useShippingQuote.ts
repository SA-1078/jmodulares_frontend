import { useEffect, useState } from 'react';
import { calculateShippingApi } from '../api/orders.api';
import type { ShippingZone } from '../types/models';

interface QuoteParams {
  tipoEntrega: 'RETIRO_LOCAL' | 'DOMICILIO';
  zone?: ShippingZone;
  subtotalNeto: number;
  pesoKg: number;
  envioGratisDesde: number;
}

export function useShippingQuote({
  tipoEntrega,
  zone,
  subtotalNeto,
  pesoKg,
  envioGratisDesde,
}: QuoteParams): number {
  const [cost, setCost] = useState(0);

  useEffect(() => {
    if (tipoEntrega === 'RETIRO_LOCAL' || !zone) {
      setCost(0);
      return;
    }
    // Evita que una respuesta anterior pise la de la zona elegida después.
    let active = true;
    void calculateShippingApi({
      tipo_entrega: 'DOMICILIO',
      id_zona: zone.id_zona,
      subtotal: subtotalNeto,
      peso_total_kg: pesoKg,
    })
      .then((res) => {
        if (active) setCost(Number(res.costo_envio));
      })
      .catch(() => {
        if (!active) return;
        const isFree = envioGratisDesde > 0 && subtotalNeto >= envioGratisDesde;
        const estimate =
          Number(zone.tarifa_base) + Number(zone.recargo_por_kg || 0) * pesoKg;
        setCost(isFree ? 0 : Number(estimate.toFixed(2)));
      });
    return () => {
      active = false;
    };
  }, [tipoEntrega, zone, subtotalNeto, pesoKg, envioGratisDesde]);

  return cost;
}
