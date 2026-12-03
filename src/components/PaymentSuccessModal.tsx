import React from 'react';
import { CheckCircle2, MessageCircle, Printer, X } from 'lucide-react';
import type { PendingOrder } from '../data/products';
import {
  FINAL_TICKET_DISCLAIMER,
  REMAINING_PAYMENT_LABELS,
  REMAINING_PAYMENT_SHORT_LABELS,
  extractDeliveryDayOnly,
  formatConfirmationTimestamp,
  formatDeliveryDayLabel,
  formatMXN,
} from '../utils/orderHelpers';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../config/store';

interface PaymentSuccessModalProps {
  order: PendingOrder | null;
  autoNotifyStatus?: 'idle' | 'sending' | 'sent' | 'error';
  onClose: () => void;
}

export const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({
  order,
  autoNotifyStatus = 'sent',
  onClose,
}) => {
  const supportWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  const depositAmount = order
    ? order.depositAmount ?? Math.round((order.total / 2) * 100) / 100
    : 0;
  const remainingAmount = order
    ? order.remainingAmount ??
      Math.round((order.total - depositAmount) * 100) / 100
    : 0;
  const remainingMethodLabel = order
    ? REMAINING_PAYMENT_SHORT_LABELS[
        order.remainingPaymentMethod || 'transferencia'
      ]
    : '';
  const remainingPaymentReminderLabel = order
    ? REMAINING_PAYMENT_LABELS[order.remainingPaymentMethod || 'transferencia']
    : '';
  const confirmedTimestamp = formatConfirmationTimestamp(order?.confirmedAt);
  const deliveryDayLabel = order
    ? formatDeliveryDayLabel(order.deliveryDate)
    : '';

  const handlePrintComanda = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-3 sm:items-center sm:p-4 print:static print:block print:overflow-visible print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-success-title"
    >
      <div
        className="fixed inset-0 bg-[#0A383E]/60 backdrop-blur-xs no-print print:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 my-auto w-full max-w-lg rounded-2xl bg-transparent print:max-w-full print:m-0">
        {/* Comanda Oficial / Ticket imprimible */}
        <div
          id="comanda-ticket"
          className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[#804708]/55 bg-[#FAF6F1] p-5 text-[#0A383E] shadow-2xl sm:p-6 print:p-4"
        >
          {/* Botón cerrar en esquina (oculto al imprimir) */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ticket digital"
            className="no-print absolute right-3 top-3 rounded-full p-1.5 text-[#4F433B] transition-colors hover:bg-[#F2E6D8] hover:text-[#0A383E] print:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Encabezado del negocio con logotipo */}
          <div className="flex flex-col items-center border-b border-dashed border-[#804708]/35 pb-4 text-center">
            <img
              src="/assets/aistudio/logo-header-transparent.png"
              alt="Miga'mía Bakehouse"
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain sm:h-12"
            />
            <p className="mt-2 text-xs font-semibold text-[#4F433B]">
              Miga&apos;mía Bakehouse · Ensenada, B.C. · WhatsApp:{' '}
              {WHATSAPP_DISPLAY}
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-700/30 bg-emerald-700 px-3.5 py-1 text-xs font-bold tracking-wide text-white">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span id="payment-success-title">
                ANTICIPO 50% PAGADO (MERCADO PAGO)
              </span>
            </div>

            {order && (
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#4F433B]">
                <span>
                  <strong className="text-[#0A383E]">Folio:</strong>{' '}
                  <span className="font-mono font-bold text-[#804708]">
                    #{order.id}
                  </span>
                </span>
                <span>
                  <strong className="text-[#0A383E]">Confirmado:</strong>{' '}
                  {confirmedTimestamp}
                </span>
              </div>
            )}

            {autoNotifyStatus === 'sending' ? (
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#804708]/30 bg-[#F2E6D8] px-3 py-1 text-[11px] font-semibold text-[#804708]">
                <span>
                  ⏳ Enviando comanda automáticamente a Miga&apos;mía Bakehouse...
                </span>
              </div>
            ) : autoNotifyStatus === 'error' ? (
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-900">
                <span>
                  Comanda generada · Contáctanos por WhatsApp si tienes dudas
                </span>
              </div>
            ) : (
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-700/25 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                <span>
                  ✅ Comanda enviada automáticamente a Miga&apos;mía Bakehouse
                </span>
              </div>
            )}
          </div>

          {order ? (
            <div className="mt-4 space-y-4">
              {/* Datos del cliente y entrega */}
              <div className="rounded-xl border border-[#E4D4C3] bg-[#F2E6D8]/65 p-3.5 text-xs leading-relaxed text-[#0A383E] sm:text-sm">
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#804708]">
                  Datos del cliente y entrega
                </p>
                <div className="grid grid-cols-1 gap-1">
                  <p>
                    <span className="font-semibold">Nombre:</span>{' '}
                    {order.customerName}
                  </p>
                  <p>
                    <span className="font-semibold">Teléfono / WhatsApp:</span>{' '}
                    {order.customerPhone || 'No proporcionado'}
                  </p>
                  <p>
                    <span className="font-semibold">Fecha de entrega:</span>{' '}
                    {deliveryDayLabel}
                  </p>
                  <p>
                    <span className="font-semibold">Punto de entrega:</span>{' '}
                    {order.meetingPoint || order.address || 'Plaza Misión'}
                  </p>
                  <p>
                    <span className="font-semibold">Presentación del pan:</span>{' '}
                    {order.breadPresentation || order.notes?.trim() || 'Entero'}
                  </p>
                </div>
              </div>

              {/* Desglose del pedido y resumen financiero */}
              <div className="rounded-xl border border-[#E4D4C3] bg-white p-3.5 sm:p-4">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#804708]">
                  Desglose del pedido
                </p>
                <ul className="divide-y divide-[#E4D4C3]/60 text-xs sm:text-sm">
                  {order.items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-start justify-between gap-3 py-1.5 first:pt-0 last:pb-0"
                    >
                      <span className="text-[#0A383E]">
                        <strong className="font-semibold">
                          {item.quantity}x
                        </strong>{' '}
                        {item.name}
                        {item.variantLabel ? (
                          <span className="text-[#4F433B]">
                            {' '}
                            ({item.variantLabel})
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 font-semibold text-[#0A383E] tabular-nums">
                        {formatMXN(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 space-y-1.5 border-t border-dashed border-[#E4D4C3] pt-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between text-[#4F433B]">
                    <span>Total del pedido</span>
                    <span className="font-medium tabular-nums">
                      {formatMXN(order.total)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-bold text-[#0A383E]">
                    <span>Anticipo Pagado (50%)</span>
                    <span className="tabular-nums">
                      {formatMXN(depositAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-[#804708]">
                    <span>Saldo Pendiente al Recibir (50%)</span>
                    <span className="tabular-nums">
                      {formatMXN(remainingAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-0.5 text-xs text-[#4F433B]">
                    <span>Forma de liquidación elegida</span>
                    <span className="font-semibold text-[#0A383E]">
                      {remainingMethodLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-4 rounded-xl border border-[#E4D4C3] bg-[#F2E6D8]/65 p-4 text-center text-sm leading-relaxed text-[#4F433B]">
              Tu anticipo del 50% ha sido aprobado exitosamente en Mercado Pago.
              Envía tu comanda oficial por WhatsApp para confirmar tu entrega.
            </p>
          )}

          {/* Condiciones y descargo legal al pie del ticket */}
          <p className="mt-4 border-t border-dashed border-[#804708]/35 pt-3 text-[11px] leading-relaxed text-gray-600">
            {FINAL_TICKET_DISCLAIMER}
          </p>

          {/* Recordatorio destacado del 50% restante al entregar */}
          {order && (
            <div className="my-4 rounded-xl border-2 border-[#804708] bg-[#F2E6D8] p-4 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#804708]">
                Recordatorio de liquidación al entregar:
              </p>
              <p className="mt-1.5 text-lg font-extrabold text-[#0A383E] tabular-nums sm:text-xl">
                Saldo pendiente (50%): {formatMXN(remainingAmount)} MXN
              </p>
              <p className="mt-1 text-xs font-semibold text-[#0A383E] sm:text-sm">
                Forma de pago elegida: {remainingPaymentReminderLabel}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4F433B]">
                Por favor ten listo este monto exacto el{' '}
                <span className="font-semibold text-[#0A383E]">
                  {extractDeliveryDayOnly(order.deliveryDate)}
                </span>{' '}
                a las 6:00 PM en{' '}
                <span className="font-semibold text-[#0A383E]">
                  {order.meetingPoint || order.address || 'Plaza Misión'}
                </span>
                .
              </p>
            </div>
          )}

          {/* Botones de acción dentro del modal (ocultos al imprimir) */}
          <div className="no-print mt-5 flex flex-col gap-2.5 print:hidden">
            <button
              type="button"
              onClick={handlePrintComanda}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#804708] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6A3A06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#804708]"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Descargar / Imprimir Comanda</span>
            </button>

            <a
              href={supportWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0A383E] bg-[#F2E6D8]/70 px-5 py-2.5 text-xs font-semibold text-[#0A383E] transition-colors hover:bg-[#0A383E] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A383E] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
