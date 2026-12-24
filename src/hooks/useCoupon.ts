import { useEffect, useState } from 'react';
import { validateCouponApi } from '../api/orders.api';
import { getApiErrorMessage } from '../api/http';

interface AppliedCoupon {
  codigo: string;
  descuento: number;
  /** Subtotal con el que se calculó el descuento. */
  subtotal: number;
}

/** Cupón del pedido; el descuento se recalcula cuando cambia el subtotal. */
export function useCoupon(subtotal: number) {
  const [applied, setApplied] = useState<AppliedCoupon | null>(null);
  const [error, setError] = useState('');
  const [validating, setValidating] = useState(false);

  const codigo = applied?.codigo;
  const outdated =
    applied !== null && subtotal > 0 && applied.subtotal !== subtotal;

  useEffect(() => {
    if (!outdated || !codigo) return;
    // Una respuesta para un subtotal anterior no debe pisar la actual.
    let active = true;
    validateCouponApi(codigo, subtotal)
      .then((res) => {
        if (active) {
          setApplied({ codigo: res.codigo, descuento: res.descuento, subtotal });
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        setApplied(null);
        setError(
          `Quitamos el cupón ${codigo}: ${getApiErrorMessage(err, 'no pudimos comprobarlo.')}`,
        );
      });
    return () => {
      active = false;
    };
  }, [outdated, codigo, subtotal]);

  const apply = async (code: string) => {
    setValidating(true);
    setError('');
    try {
      const res = await validateCouponApi(code, subtotal);
      setApplied({ codigo: res.codigo, descuento: res.descuento, subtotal });
    } catch (err: unknown) {
      setApplied(null);
      setError(getApiErrorMessage(err, 'Cupón inválido o vencido.'));
    } finally {
      setValidating(false);
    }
  };

  return {
    applied,
    error,
    /** El descuento mostrado aún no corresponde al pedido actual. */
    validating: validating || outdated,
    apply,
    remove: () => {
      setApplied(null);
      setError('');
    },
    clearError: () => setError(''),
  };
}

export type CouponState = ReturnType<typeof useCoupon>;
