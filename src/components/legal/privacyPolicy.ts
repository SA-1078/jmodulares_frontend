import type { StoreConfig } from '../../types/models';
import { getConfiguredRuc } from '../../utils/bankDetails';
import type { LegalMeta } from './legalDefaults';

/** Cámbiala cada vez que edites el texto. */
const UPDATED_AT = '23 de diciembre de 2026';

/**
 * Describe lo que la tienda hace de verdad con los datos. Si se guarda un dato
 * nuevo o se usa otro proveedor, hay que añadirlo aquí.
 */
export function buildPrivacyPolicy(config: StoreConfig): LegalMeta {
  const store = config.nombre_tienda || 'Nuestra Tienda';
  const email = config.email_contacto || 'nuestro correo de atención';
  const ruc = getConfiguredRuc(config.datos_bancarios);
  const contact = [
    ruc && `RUC ${ruc}`,
    config.direccion_local && `domicilio en ${config.direccion_local}`,
    `correo ${email}`,
    config.whatsapp_numero && `teléfono +${config.whatsapp_numero}`,
  ]
    .filter(Boolean)
    .join(', ');

  return {
    title: 'Política de Privacidad y Protección de Datos',
    subtitle: `Tratamiento de datos personales conforme a la LOPDP del Ecuador. Última actualización: ${UPDATED_AT}.`,
    seoDescription: `Política de privacidad y tratamiento de datos personales de ${store}.`,
    sections: [
      {
        heading: '1. Responsable del tratamiento',
        body: `${store} (${contact}) es responsable de los datos personales que nos entregas en esta tienda, que se guardan en nuestra base de datos de clientes y pedidos.`,
      },
      {
        heading: '2. Qué datos guardamos y para qué',
        items: [
          'Cuenta: nombre, correo, teléfono y contraseña, para identificarte y contactarte sobre tus pedidos. La contraseña se guarda cifrada de forma irreversible: no podemos leerla.',
          'Facturación: tipo y número de documento (cédula, RUC o pasaporte) y razón social. Si los guardas en Mi cuenta, los completamos por ti en tus próximos pedidos. Puedes cambiarlos en cada compra.',
          'Entrega: provincia, ciudad y dirección. Si las guardas en Mi cuenta, las usamos por defecto cuando eliges envío a domicilio.',
          'Pedidos: los datos anteriores tal como los confirmaste, los productos, el importe, la forma de pago, las referencias para llegar, el horario preferido y tus notas, para preparar, entregar y respaldar la compra.',
          'Contacto y cotizaciones: nombre, correo, teléfono, mensaje y, si compras para una empresa, sus datos, para responderte.',
          'Reseñas: tu calificación, comentario y nombre. Si tienes la sesión iniciada, usamos el nombre de tu cuenta. El nombre y el comentario se publican en la ficha del producto.',
          'Seguridad: fecha, dirección IP, navegador y correo de cada inicio de sesión, para detectar accesos no autorizados.',
          'Actividad: con la sesión iniciada, tu carrito, las últimas 50 sillas que viste y tus últimas 50 búsquedas, para saber qué productos interesan más.',
        ],
      },
      {
        heading: '3. Por qué podemos usarlos',
        items: [
          'Para cumplir el contrato de compra o atender lo que pides antes de comprar: cuenta, pedidos, entregas y cotizaciones.',
          'Para cumplir obligaciones legales: facturación y registros tributarios.',
          'Por interés legítimo: seguridad de las cuentas y mejora del catálogo.',
          'Con tu consentimiento: publicar tus reseñas y guardar en tu perfil datos que no son obligatorios. Puedes retirarlo en cualquier momento, sin costo.',
        ],
      },
      {
        heading: '4. Datos obligatorios y opcionales',
        body: 'Los campos marcados con asterisco son necesarios: sin ellos no podemos crear tu cuenta, procesar el pedido o responderte. Los datos de facturación y entrega de Mi cuenta son opcionales. Si un dato es incorrecto, el comprobante o la entrega pueden fallar, así que revísalos antes de confirmar.',
      },
      {
        heading: '5. Quién más recibe datos',
        body: 'No vendemos tus datos. Solo los tratan, en la medida necesaria, los servicios que hacen funcionar la tienda:',
        items: [
          'Supabase (base de datos e imágenes) y Vercel (alojamiento de la web).',
          'Payphone, para los pagos en línea. Le enviamos el importe y el código del pedido. Los datos de tu tarjeta los recibe directamente Payphone: nosotros no vemos ni guardamos el número ni el código de seguridad.',
          'Nuestro proveedor de correo, para enviar y recibir avisos de pedidos, consultas y códigos de recuperación.',
          'WhatsApp, solo si decides escribirnos o confirmar tu pedido por ahí. El mensaje incluye el detalle del pedido, tu nombre, la entrega y tus notas.',
          'Quienes realizan la entrega, que reciben el nombre, el teléfono y la dirección.',
          'Google Fonts y Unsplash, de donde se cargan tipografías e imágenes, que reciben la dirección IP de tu navegador.',
          'Las autoridades, cuando la ley nos obligue.',
        ],
      },
      {
        heading: '6. Datos fuera del Ecuador',
        body: 'Algunos de estos servicios tratan datos en servidores ubicados fuera del Ecuador, incluidos los Estados Unidos. Los usamos solo para las finalidades descritas en esta política.',
      },
      {
        heading: '7. Cuánto tiempo los conservamos',
        items: [
          'Cuenta, perfil y actividad: mientras tengas la cuenta o hasta que pidas eliminarlos.',
          'Pedidos y comprobantes: al menos 7 años, por obligación tributaria, aunque elimines la cuenta.',
          'Consultas, cotizaciones y registros de acceso: mientras sean necesarios para atenderte o por seguridad, o hasta que pidas eliminarlos y no exista una obligación de conservarlos.',
          'Códigos de recuperación de contraseña: se guardan cifrados y caducan a los 15 minutos.',
        ],
      },
      {
        heading: '8. Lo que se guarda en tu navegador',
        body: 'La tienda usa el almacenamiento de tu navegador para mantener la sesión, el carrito, los favoritos, las sillas que comparas, las vistas recientemente, tus respuestas de la guía y el tema claro u oscuro. No usamos cookies de publicidad. Puedes borrarlo desde la configuración del navegador.',
      },
      {
        heading: '9. Tus derechos',
        body: `Puedes pedir acceso, rectificación, actualización, eliminación, oposición, anulación, limitación y portabilidad de tus datos, y retirar tu consentimiento. En Mi cuenta puedes corregir o borrar los datos de facturación y entrega. Para lo demás, incluida la eliminación de la cuenta, escribe a ${email} desde el correo con el que te registraste. Las solicitudes de acceso, rectificación, eliminación y oposición se responden en un plazo de 15 días.`,
      },
      {
        heading: '10. Decisiones automatizadas y reclamos',
        body: 'No tomamos decisiones automatizadas que te afecten legalmente. Si no respondemos o no estás conforme con la respuesta, puedes reclamar ante la Superintendencia de Protección de Datos Personales del Ecuador (spdp.gob.ec).',
      },
    ],
  };
}
