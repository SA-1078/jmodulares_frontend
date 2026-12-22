import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApiErrorMessage } from '../api/http';
import { createPayphoneLinkApi } from '../api/orders.api';

/** Paga con Payphone un pedido ya creado, sin volver a registrarlo. */
export function usePayphonePayment() {
  const navigate = useNavigate();
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');

  const pay = async (idVenta: number) => {
    setPaying(true);
    setPayError('');
    try {
      const { paymentUrl } = await createPayphoneLinkApi({ id_venta: idVenta });
      if (!paymentUrl) throw new Error('Payphone no devolvió un enlace');
      if (paymentUrl.startsWith(window.location.origin)) {
        navigate(paymentUrl.replace(window.location.origin, ''));
      } else {
        window.location.href = paymentUrl;
      }
    } catch (err: unknown) {
      setPayError(
        getApiErrorMessage(err, 'No pudimos abrir Payphone. Inténtalo de nuevo.'),
      );
    } finally {
      setPaying(false);
    }
  };

  return { paying, payError, pay };
}
