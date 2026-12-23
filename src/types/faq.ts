export interface Faq {
  id_faq: number;
  pregunta: string;
  respuesta: string;
  categoria: string | null;
  orden: number;
  activo: boolean;
}

export type FaqPayload = Omit<Faq, 'id_faq'>;
