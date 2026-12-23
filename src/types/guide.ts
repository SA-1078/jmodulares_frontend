export type ChairUse = 'trabajo' | 'juego' | 'comedor' | 'visitas';
export type SittingHours = 'pocas' | 'medias' | 'muchas';

export interface GuideAnswers {
  uso?: ChairUse;
  horas?: SittingHours;
  /** Kilos que la silla debe soportar; 0 si se prefiere no decirlo. */
  peso?: number;
  /** Precio máximo sin IVA; 0 si no hay límite. */
  presupuesto?: number;
}

export interface GuideStep {
  key: keyof GuideAnswers;
  title: string;
  help?: string;
  options: Array<{ value: string | number; label: string }>;
}

export interface Recommendation {
  id: number;
  reasons: string[];
  /** Algo que conviene confirmar antes de comprar. */
  caution?: string;
}
