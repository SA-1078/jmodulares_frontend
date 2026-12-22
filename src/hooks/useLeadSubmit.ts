import { useState } from 'react';
import { createLeadApi } from '../api/admin.api';
import { getApiErrorMessage } from '../api/http';

interface LeadData {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
}

/** Envía un formulario de contacto y expone su estado. */
export function useLeadSubmit() {
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  /** Devuelve true si se envió. */
  const submit = async (lead: LeadData): Promise<boolean> => {
    setSending(true);
    setDone(false);
    setError('');
    try {
      await createLeadApi(lead);
      setDone(true);
      return true;
    } catch (err: unknown) {
      setError(
        getApiErrorMessage(
          err,
          'No pudimos enviar tu solicitud. Inténtalo de nuevo en unos minutos.',
        ),
      );
      return false;
    } finally {
      setSending(false);
    }
  };

  return { sending, done, error, submit };
}
