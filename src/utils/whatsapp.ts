/** Enlace a WhatsApp con mensaje, o null si la tienda no tiene número. */
export function buildWhatsappLink(
  phone: string | null | undefined,
  message: string,
): string | null {
  const digits = (phone || '').replace(/\D/g, '');
  return digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : null;
}
