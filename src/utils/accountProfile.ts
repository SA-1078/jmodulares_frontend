import type { User } from '../types/models';

export interface ProfileFields {
  nombre: string;
  telefono: string;
  tipo_identificacion: string;
  identificacion: string;
  razon_social: string;
  provincia: string;
  ciudad: string;
  direccion_entrega: string;
}

export type ProfileSection = 'datos' | 'facturacion' | 'entrega';
export type AccountSection = ProfileSection | 'seguridad';

/** Cada sección guarda solo sus campos. */
export const SECTION_FIELDS: Record<ProfileSection, (keyof ProfileFields)[]> = {
  datos: ['nombre', 'telefono'],
  facturacion: ['tipo_identificacion', 'identificacion', 'razon_social'],
  entrega: ['ciudad', 'provincia', 'direccion_entrega'],
};

export function getSavedProfile(user: User | null): ProfileFields {
  return {
    nombre: user?.nombre ?? '',
    telefono: user?.telefono ?? '',
    tipo_identificacion: user?.tipo_identificacion || 'CEDULA',
    identificacion: user?.identificacion ?? '',
    razon_social: user?.razon_social ?? '',
    provincia: user?.provincia ?? '',
    ciudad: user?.ciudad ?? '',
    direccion_entrega: user?.direccion_entrega ?? '',
  };
}

/** Si la sección ya tiene lo que el checkout completa por el cliente. */
export function isSectionComplete(
  section: ProfileSection,
  profile: ProfileFields,
): boolean {
  if (section === 'datos') return Boolean(profile.nombre && profile.telefono);
  if (section === 'facturacion') return Boolean(profile.identificacion);
  return Boolean(profile.ciudad && profile.direccion_entrega);
}

export function parseAccountSection(value: string | null): AccountSection {
  return value === 'facturacion' || value === 'entrega' || value === 'seguridad'
    ? value
    : 'datos';
}
