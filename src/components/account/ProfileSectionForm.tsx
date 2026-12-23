import type { useProfileForm } from '../../hooks/useProfileForm';
import type { ProfileSection } from '../../utils/accountProfile';
import { getIdentificationError } from '../../utils/identification';
import { AccountSectionForm } from './AccountSectionForm';
import { BillingFields } from './BillingFields';
import { DeliveryFields } from './DeliveryFields';
import { PersonalFields } from './PersonalFields';

const TEXTS: Record<ProfileSection, { title: string; description: string }> = {
  datos: {
    title: 'Datos personales',
    description: 'Los usamos para contactarte sobre tus pedidos.',
  },
  facturacion: {
    title: 'Facturación',
    description: 'Completaremos estos datos por ti en cada pedido.',
  },
  entrega: {
    title: 'Dirección de entrega',
    description: 'La usaremos por defecto cuando elijas envío a domicilio.',
  },
};

interface Props {
  section: ProfileSection;
  email: string;
  form: ReturnType<typeof useProfileForm>;
}

export function ProfileSectionForm({ section, email, form }: Props) {
  const { values, change, saving, message } = form;
  const dirty = form.isDirty(section);
  const valid =
    section === 'datos'
      ? Boolean(values.nombre.trim() && values.telefono.trim())
      : section !== 'facturacion' ||
        !getIdentificationError(
          values.tipo_identificacion,
          values.identificacion,
        );

  return (
    <AccountSectionForm
      {...TEXTS[section]}
      message={message?.section === section ? message : null}
      submitLabel="Guardar cambios"
      saving={saving}
      canSubmit={dirty && valid}
      hint={dirty ? 'Tienes cambios sin guardar.' : undefined}
      onSubmit={() => void form.save(section)}
    >
      {section === 'datos' && (
        <PersonalFields values={values} email={email} onChange={change} />
      )}
      {section === 'facturacion' && (
        <BillingFields values={values} onChange={change} />
      )}
      {section === 'entrega' && (
        <DeliveryFields values={values} onChange={change} />
      )}
    </AccountSectionForm>
  );
}
