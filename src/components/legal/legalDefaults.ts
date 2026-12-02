import type { StoreConfig } from '../../types/models';

export type LegalDocType =
  | 'terminos_condiciones'
  | 'politica_privacidad'
  | 'garantia_devoluciones';

export interface LegalMeta {
  title: string;
  subtitle: string;
  seoDescription: string;
  sections: Array<{ heading: string; body: string }>;
}

export function buildLegalDocument(
  type: LegalDocType,
  config: StoreConfig,
): LegalMeta {
  const store = config.nombre_tienda || 'Nuestra Tienda';
  const email = config.email_contacto || 'nuestro correo de atención';
  const address = config.direccion_local || 'Ecuador';
  const iva = Number(config.iva_porcentaje ?? 15);
  const ruc = config.datos_bancarios?.ruc_cedula || 'registrado ante el SRI';

  if (type === 'terminos_condiciones') {
    return {
      title: 'Términos y Condiciones de Compra',
      subtitle: `Condiciones generales aplicables a pedidos realizados en ${store}`,
      seoDescription: `Términos y condiciones de compra, pagos con Payphone y entregas en ${store}.`,
      sections: [
        {
          heading: '1. Identificación del comercio',
          body: `${store}, con domicilio comercial en ${address} y RUC/identificación ${ruc}, pone a disposición de sus clientes esta tienda online para la compra de sillas y mobiliario en la República del Ecuador.`,
        },
        {
          heading: '2. Precios, impuestos y disponibilidad',
          body: `Todos los precios están expresados en dólares estadounidenses (USD). El IVA vigente (${iva}%) y el costo de envío aplicable según la ciudad de destino se desglosan de forma transparente antes de confirmar el pago. La disponibilidad se actualiza en tiempo real por variante y SKU.`,
        },
        {
          heading: '3. Métodos de pago',
          body: `Aceptamos pagos electrónicos con tarjetas de crédito y débito a través de Payphone Ecuador, transferencias bancarias verificadas y coordinación directa por WhatsApp. Los pedidos con tarjeta quedan confirmados únicamente tras la aprobación oficial de la pasarela.`,
        },
        {
          heading: '4. Envíos y retiro en local',
          body: `El cliente puede elegir retiro en local o envío a domicilio a nivel nacional. Los tiempos de entrega son estimados en días hábiles contados a partir de la confirmación del pago.`,
        },
        {
          heading: '5. Atención y soporte',
          body: `Para consultas, reclamos o solicitudes de facturación puedes comunicarte al correo ${email}.`,
        },
      ],
    };
  }

  if (type === 'politica_privacidad') {
    return {
      title: 'Política de Privacidad y Protección de Datos',
      subtitle: 'Tratamiento de datos personales conforme a la LOPDP del Ecuador',
      seoDescription: `Política de privacidad y tratamiento de datos personales de ${store}.`,
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          body: `${store} (ubicado en ${address}, correo ${email}) es responsable del tratamiento legítimo, confidencial y seguro de los datos personales que proporcionas al registrarte o comprar.`,
        },
        {
          heading: '2. Datos que recopilamos y finalidad',
          body: `Recopilamos únicamente los datos necesarios para procesar tus pedidos, emitir comprobantes, coordinar entregas y brindar soporte postventa: nombre, correo electrónico, teléfono, identificación (Cédula/RUC), razón social y dirección de entrega.`,
        },
        {
          heading: '3. Seguridad de pagos',
          body: `${store} no almacena números de tarjetas de crédito ni códigos CVV. Todas las transacciones con tarjeta son procesadas directamente mediante los canales cifrados de Payphone Ecuador.`,
        },
        {
          heading: '4. Derechos del titular (ARCO / LOPDP)',
          body: `De conformidad con la Ley Orgánica de Protección de Datos Personales del Ecuador, puedes solicitar acceso, rectificación, actualización o eliminación de tus datos escribiendo a ${email} o actualizando tu perfil en la sección Mi Cuenta.`,
        },
      ],
    };
  }

  return {
    title: 'Política de Garantía, Cambios y Devoluciones',
    subtitle: 'Respaldo local y cobertura sobre defectos de fabricación',
    seoDescription: `Condiciones de garantía, cambios y devoluciones de sillas en ${store}.`,
    sections: [
      {
        heading: '1. Cobertura de garantía',
        body: `Todas nuestras sillas cuentan con garantía local frente a defectos de fabricación en pistón neumático, base, ruedas y mecanismos estructurales, según los meses especificados en la ficha técnica de cada modelo.`,
      },
      {
        heading: '2. Cambios y devoluciones',
        body: `Si recibes un producto con daños de transporte o distinto al solicitado, dispones de 7 días calendario desde la entrega para reportarlo a ${email} adjuntando fotografías y tu código de orden.`,
      },
      {
        heading: '3. Exclusiones',
        body: `La garantía no cubre desgaste natural por uso, daños ocasionados por armado incorrecto, humedad, exposición prolongada al sol o exceder el peso máximo soportado indicado en la ficha técnica.`,
      },
      {
        heading: '4. Procedimiento de reembolso o reposición',
        body: `Una vez verificado el reporte técnico por nuestro equipo, procederemos con el envío del repuesto, cambio del producto o devolución del valor pagado dentro de un plazo máximo de 10 días hábiles.`,
      },
    ],
  };
}
