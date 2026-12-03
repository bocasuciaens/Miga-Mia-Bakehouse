import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../config/store';
import type { PendingOrder, RemainingPaymentMethod } from '../data/products';

export const REMAINING_PAYMENT_LABELS: Record<RemainingPaymentMethod, string> = {
  transferencia: 'Transferencia digital / Mercado Pago',
  terminal: 'Terminal punto de venta (Tarjeta débito/crédito al recibir)',
  efectivo: 'Efectivo exacto',
};

export const REMAINING_PAYMENT_SHORT_LABELS: Record<
  RemainingPaymentMethod,
  string
> = {
  transferencia: 'Transferencia / Mercado Pago',
  terminal: 'Terminal con Tarjeta',
  efectivo: 'Efectivo exacto',
};

export const FINAL_TICKET_DISCLAIMER =
  'Condiciones aceptadas por el cliente: Anticipo del 50% no reembolsable en caso de cancelación (horneado bajo pedido con 48 hrs de anticipación). Entrega puntual a las 6:00 PM en el punto elegido. Cualquier modificación posterior a la generación de este ticket estará sujeta a disponibilidad y tendrá un costo adicional de $40 MXN.';

export function formatMXN(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPriceCompact(amount: number): string {
  return `$${amount} MXN`;
}

const SPANISH_MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
] as const;

export function getValidDeliveryDates(count = 6): string[] {
  const minDeliveryTime = Date.now() + 48 * 60 * 60 * 1000;
  const now = new Date();
  const results: string[] = [];

  for (let offset = 0; offset <= 30 && results.length < count; offset += 1) {
    const candidate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + offset,
      18,
      0,
      0,
      0
    );
    const dayOfWeek = candidate.getDay();
    if (dayOfWeek !== 4 && dayOfWeek !== 0) continue;
    if (candidate.getTime() < minDeliveryTime) continue;

    const dayName = dayOfWeek === 4 ? 'Jueves' : 'Domingo';
    const dayNumber = candidate.getDate();
    const monthName = SPANISH_MONTHS[candidate.getMonth()];
    results.push(`${dayName} ${dayNumber} de ${monthName} · 6:00 PM`);
  }

  return results;
}

export function getMinDeliveryDateString(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const parts = isoDate.split('-');
  const [year, month, day] = parts.map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDeliveryDayLabel(deliveryDate: string): string {
  if (!deliveryDate) return 'Jueves o Domingo · 6:00 PM';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate)) {
    return deliveryDate;
  }
  const readable = formatReadableDate(deliveryDate);
  const capitalized = readable.charAt(0).toUpperCase() + readable.slice(1);
  return `${capitalized} · 6:00 PM`;
}

export function extractDeliveryDayOnly(deliveryDate: string): string {
  const formatted = formatDeliveryDayLabel(deliveryDate);
  return formatted.replace(/\s*·\s*6:00\s*PM$/i, '').trim();
}

export function formatConfirmationTimestamp(isoTimestamp?: string): string {
  const date = isoTimestamp ? new Date(isoTimestamp) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toLocaleString('es-MX', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return date.toLocaleString('es-MX', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildOrderFinancialLines(order: PendingOrder): string[] {
  const isFullPayment = order.paymentMode === '100';
  const depositAmount = isFullPayment
    ? order.total
    : order.depositAmount ?? Math.round((order.total / 2) * 100) / 100;
  const remainingAmount = isFullPayment
    ? 0
    : order.remainingAmount ??
      Math.round((order.total - depositAmount) * 100) / 100;
  const methodLabel = isFullPayment
    ? 'Liquidado por adelantado'
    : REMAINING_PAYMENT_LABELS[order.remainingPaymentMethod || 'transferencia'];

  if (isFullPayment) {
    return [
      `💰 *Total del pedido:* ${formatMXN(order.total)}`,
      `💳 *Pagado en Mercado Pago (100%):* ${formatMXN(depositAmount)} ✅`,
      `📦 *SALDO PENDIENTE AL ENTREGAR:* $0.00 MXN (Liquidado)`,
    ];
  }

  return [
    `💰 *Total del pedido:* ${formatMXN(order.total)}`,
    `💳 *Anticipo pagado (50%):* ${formatMXN(depositAmount)} ✅`,
    `📦 *SALDO PENDIENTE AL ENTREGAR (50%):* ${formatMXN(
      remainingAmount
    )} (${methodLabel})`,
  ];
}

export function buildPaidOrderWhatsAppUrl(order: PendingOrder): string {
  const itemLines = order.items
    .map((item) => {
      const variantText = item.variantLabel ? ` (${item.variantLabel})` : '';
      return `• ${item.quantity}x ${item.name}${variantText} — ${formatMXN(
        item.unitPrice * item.quantity
      )}`;
    })
    .join('\n');

  const meetingPoint = order.meetingPoint || order.address || 'Plaza Misión';
  const confirmedAtText = formatConfirmationTimestamp(order.confirmedAt);
  const deliveryDayText = formatDeliveryDayLabel(order.deliveryDate);
  const presentationText =
    order.breadPresentation || order.notes?.trim() || 'Entero';

  const lines = [
    '✅ *ANTICIPO 50% PAGADO (MERCADO PAGO)*',
    `🥐 *Miga'mía Bakehouse · Ensenada, B.C.* · WhatsApp: ${WHATSAPP_DISPLAY}`,
    `🧾 *Folio:* #${order.id}`,
    `⏱️ *Confirmado:* ${confirmedAtText}`,
    '',
    '*Datos del Cliente y Entrega:*',
    `👤 *Nombre:* ${order.customerName}`,
    `📱 *Teléfono / WhatsApp:* ${order.customerPhone || 'No proporcionado'}`,
    `📅 *Fecha de entrega:* ${deliveryDayText}`,
    `📍 *Punto de entrega:* ${meetingPoint}`,
    `🍞 *Presentación del pan:* ${presentationText}`,
    '',
    '*Desglose del Pedido:*',
    itemLines,
    '',
    ...buildOrderFinancialLines(order),
    '',
    `_${FINAL_TICKET_DISCLAIMER}_`,
    '',
    '*Comanda generada automáticamente tras pago en Mercado Pago. Condiciones aceptadas por el cliente.*',
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildManualOrderWhatsAppUrl(order: PendingOrder): string {
  const itemLines = order.items
    .map((item) => {
      const variantText = item.variantLabel ? ` — ${item.variantLabel}` : '';
      return `• ${item.quantity}x ${item.name}${variantText} (${formatMXN(
        item.unitPrice * item.quantity
      )})`;
    })
    .join('\n');

  const meetingPoint = order.meetingPoint || order.address || 'Plaza Misión';

  const lines = [
    "🥖 *NUEVO PEDIDO — MIGA'MÍA BAKEHOUSE* 🥖",
    '',
    `👤 *Cliente:* ${order.customerName}`,
    order.customerPhone
      ? `📱 *Teléfono / WhatsApp:* ${order.customerPhone}`
      : null,
    `📅 *Fecha de entrega:* ${formatDeliveryDayLabel(order.deliveryDate)}`,
    `📍 *Punto de entrega:* ${meetingPoint}`,
    `🍞 *Presentación del pan:* ${order.breadPresentation || order.notes?.trim() || 'Entero'}`,
    '',
    '*Detalle del pedido:*',
    itemLines,
    '',
    ...buildOrderFinancialLines(order),
  ].filter((line) => line !== null);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWholesaleWhatsAppUrl(params: {
  businessName: string;
  contactName: string;
  phone: string;
  estimatedVolume: string;
}): string {
  const lines = [
    "🌾 *REGISTRO MAYOREO — MIGA'MÍA BAKEHOUSE* 🌾",
    '',
    `🏪 *Restaurante / Cafetería:* ${params.businessName}`,
    `👤 *Contacto:* ${params.contactName}`,
    `📱 *WhatsApp:* ${params.phone}`,
    `🥖 *Volumen estimado:* ${params.estimatedVolume}`,
    '',
    '¡Hola! Quiero recibir muestras y precios de mayoreo de pan de masa madre para mi negocio en Ensenada.',
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
