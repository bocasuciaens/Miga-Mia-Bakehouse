import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Banknote,
  CalendarClock,
  CreditCard,
  Loader2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import { MEETING_POINTS, PENDING_ORDER_STORAGE_KEY } from '../config/store';
import type {
  BreadPresentation,
  CartItem,
  PendingOrder,
  RemainingPaymentMethod,
} from '../data/products';
import {
  formatDeliveryDayLabel,
  formatMXN,
  getValidDeliveryDates,
  REMAINING_PAYMENT_SHORT_LABELS,
} from '../utils/orderHelpers';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const validDeliveryDates = useMemo(() => {
    void isOpen;
    return getValidDeliveryDates(6);
  }, [isOpen]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(
    () => getValidDeliveryDates(6)[0] || ''
  );
  const [meetingPoint, setMeetingPoint] = useState<string>(MEETING_POINTS[0]);
  const [breadPresentation, setBreadPresentation] =
    useState<BreadPresentation>('Entero');
  const [paymentMode, setPaymentMode] = useState<'50' | '100'>('50');
  const [remainingPaymentMethod, setRemainingPaymentMethod] =
    useState<RemainingPaymentMethod>('transferencia');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingConfirmOrder, setPendingConfirmOrder] =
    useState<PendingOrder | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [modalError, setModalError] = useState('');

  useEffect(() => {
    if (
      validDeliveryDates.length > 0 &&
      !validDeliveryDates.includes(deliveryDate)
    ) {
      setDeliveryDate(validDeliveryDates[0]);
    }
  }, [validDeliveryDates, deliveryDate]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const MIN_ORDER_SUBTOTAL = 130;
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const isBelowMinOrder = subtotal < MIN_ORDER_SUBTOTAL;
  const missingForMinOrder = Math.max(0, MIN_ORDER_SUBTOTAL - subtotal);
  const shippingCost = 0;
  const total = subtotal;
  const depositAmount = Math.round((total / 2) * 100) / 100;
  const remainingAmount = Math.round((total - depositAmount) * 100) / 100;

  const validateAndBuildOrder = (): PendingOrder | null => {
    setFormError('');

    if (items.length === 0) {
      setFormError('Agrega al menos un producto antes de continuar.');
      return null;
    }

    if (subtotal < MIN_ORDER_SUBTOTAL) {
      setFormError(
        `El pedido mínimo para entrega es de $130.00 MXN. Te faltan $${missingForMinOrder.toFixed(2)} MXN (¡agrega unos buns, nuestro Paquete de 3 Mini Hogazas o el Paquete Degustación!).`
      );
      return null;
    }

    if (!customerName.trim()) {
      setFormError('Por favor ingresa tu nombre completo.');
      return null;
    }

    const phoneDigits = customerPhone.replace(/\D/g, '');
    if (!customerPhone.trim() || phoneDigits.length < 7) {
      setFormError(
        'Por favor ingresa un número de teléfono o WhatsApp válido.'
      );
      return null;
    }

    if (!deliveryDate || !validDeliveryDates.includes(deliveryDate)) {
      setFormError(
        'Por favor selecciona una fecha de entrega válida (jueves o domingo con 48 hrs de anticipación).'
      );
      return null;
    }

    if (!meetingPoint) {
      setFormError('Por favor selecciona tu punto de entrega en Ensenada.');
      return null;
    }

    const year = new Date().getFullYear();
    const randomSuffix = Math.random().toString(36).slice(2, 6).toUpperCase();

    const activeDeposit =
      paymentMode === '100' ? total : depositAmount;
    const activeRemaining = paymentMode === '100' ? 0 : remainingAmount;

    return {
      id: `MM-${year}-${randomSuffix}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryDate,
      deliveryMethod: 'pickup',
      meetingPoint,
      address: meetingPoint,
      breadPresentation,
      notes: breadPresentation,
      items,
      subtotal,
      shippingCost,
      total,
      depositAmount: activeDeposit,
      remainingAmount: activeRemaining,
      remainingPaymentMethod:
        paymentMode === '100' ? 'transferencia' : remainingPaymentMethod,
      requiresInvoice: false,
      paymentMode,
    };
  };

  const handleOpenConfirmModal = (e: React.FormEvent) => {
    e.preventDefault();
    const pendingOrder = validateAndBuildOrder();
    if (!pendingOrder) return;
    setTermsAccepted(false);
    setModalError('');
    setPendingConfirmOrder(pendingOrder);
  };

  const handleConfirmAndPayMercadoPago = async () => {
    if (!pendingConfirmOrder || !termsAccepted) return;

    try {
      setIsSubmitting(true);
      setModalError('');
      localStorage.setItem(
        PENDING_ORDER_STORAGE_KEY,
        JSON.stringify(pendingConfirmOrder)
      );

      const response = await fetch('/api/create-preference', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          depositAmount: pendingConfirmOrder.depositAmount,
          paymentMode: pendingConfirmOrder.paymentMode || '50',
          customerInfo: {
            customerName: pendingConfirmOrder.customerName,
            customerPhone: pendingConfirmOrder.customerPhone,
            deliveryDate: pendingConfirmOrder.deliveryDate,
            deliveryMethod: pendingConfirmOrder.deliveryMethod,
            meetingPoint: pendingConfirmOrder.meetingPoint,
            address: pendingConfirmOrder.address,
            notes: pendingConfirmOrder.notes,
            remainingPaymentMethod:
              pendingConfirmOrder.remainingPaymentMethod,
            requiresInvoice: pendingConfirmOrder.requiresInvoice,
          },
          items: pendingConfirmOrder.items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
            meta: item.meta,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data?.init_point) {
        setModalError(
          data?.error ||
            'No pudimos conectar con Mercado Pago en este momento.'
        );
        return;
      }

      if (
        typeof data.init_point === 'string' &&
        data.init_point.startsWith('https://')
      ) {
        window.location.assign(data.init_point);
      } else {
        setModalError('URL de pago inválida recibida de Mercado Pago.');
      }
    } catch {
      setModalError(
        'Ocurrió un error de conexión al generar el pago. Intenta nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Fondo oscuro */}
      <div
        className="fixed inset-0 bg-[#0A383E]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel deslizable */}
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#FAF6F1] shadow-2xl">
        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-[#E4D4C3] bg-[#F2E6D8] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="h-5 w-5 text-[#804708]"
              aria-hidden="true"
            />
            <h2
              id="cart-drawer-title"
              className="font-serif text-xl font-semibold text-[#0A383E]"
            >
              Tu Pedido
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4D4C3] bg-white text-[#0A383E] transition-colors hover:border-[#804708] hover:text-[#804708] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A383E]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Contenido con scroll */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E4D4C3] bg-[#F2E6D8] text-[#804708]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#0A383E]">
                Tu bolsa está vacía
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#4F433B]">
                Explora nuestro pan de masa madre y bollería artesanal para
                agendar tu próximo horneado.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  document
                    .querySelector('#menu')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 rounded-full bg-[#804708] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6A3A06]"
              >
                Ir al Menú
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Lista de productos */}
              <ul className="divide-y divide-[#E4D4C3] rounded-2xl border border-[#E4D4C3] bg-[#F2E6D8] px-4">
                {items.map((item) => (
                  <li key={item.key} className="flex items-start gap-3.5 py-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E4D4C3] bg-[#FAF6F1]">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif text-sm font-semibold text-[#0A383E]">
                            {item.name}
                          </h4>
                          {item.variantLabel && (
                            <p className="mt-0.5 text-xs text-[#4F433B]">
                              {item.variantLabel}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Eliminar ${item.name}`}
                          className="rounded-lg p-1 text-[#4F433B] transition-colors hover:bg-[#FAF6F1] hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#E4D4C3] bg-[#FAF6F1]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Disminuir cantidad de ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#0A383E] hover:text-[#804708]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-[#0A383E] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Aumentar cantidad de ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#0A383E] hover:text-[#804708]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#0A383E] tabular-nums">
                          {formatMXN(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Formulario de datos del pedido */}
              <form
                id="checkout-form"
                onSubmit={handleOpenConfirmModal}
                noValidate
                className="space-y-4 rounded-2xl border border-[#E4D4C3] bg-[#F2E6D8] p-4 sm:p-5"
              >
                <h3 className="font-serif text-lg font-semibold text-[#0A383E]">
                  Datos de entrega y horneado
                </h3>

                {/* Nombre */}
                <div>
                  <label
                    htmlFor="cart-name"
                    className="block text-sm font-medium text-[#0A383E]"
                  >
                    Nombre *
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="mt-1.5 w-full rounded-xl border border-[#E4D4C3] bg-white px-3.5 py-2.5 text-sm text-[#0A383E] placeholder:text-[#8B7D74] focus:border-[#0A383E] focus:outline-none focus:ring-2 focus:ring-[#0A383E]/15"
                  />
                </div>

                {/* Teléfono / WhatsApp del cliente */}
                <div>
                  <label
                    htmlFor="cart-phone"
                    className="block text-sm font-medium text-[#0A383E]"
                  >
                    Teléfono / WhatsApp del cliente *
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Ej. 646 123 4567"
                    className="mt-1.5 w-full rounded-xl border border-[#E4D4C3] bg-white px-3.5 py-2.5 text-sm text-[#0A383E] placeholder:text-[#8B7D74] focus:border-[#0A383E] focus:outline-none focus:ring-2 focus:ring-[#0A383E]/15"
                  />
                </div>

                {/* Fecha de entrega automatizada (Solo jueves y domingos +48h) */}
                <div>
                  <label
                    htmlFor="cart-date"
                    className="flex items-center gap-1.5 text-sm font-medium text-[#0A383E]"
                  >
                    <CalendarClock
                      className="h-4 w-4 shrink-0 text-[#804708]"
                      aria-hidden="true"
                    />
                    <span>Fecha de entrega *</span>
                  </label>
                  <select
                    id="cart-date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E4D4C3] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0A383E] focus:border-[#0A383E] focus:outline-none focus:ring-2 focus:ring-[#0A383E]/15"
                  >
                    {validDeliveryDates.map((dateOption) => (
                      <option key={dateOption} value={dateOption}>
                        {dateOption}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Punto de entrega fijo en Ensenada */}
                <div>
                  <label
                    htmlFor="cart-meeting-point"
                    className="flex items-center gap-1.5 text-sm font-medium text-[#0A383E]"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#804708]" aria-hidden="true" />
                    <span>Punto de entrega en Ensenada (6:00 PM) *</span>
                  </label>
                  <select
                    id="cart-meeting-point"
                    required
                    value={meetingPoint}
                    onChange={(e) => setMeetingPoint(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E4D4C3] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0A383E] focus:border-[#0A383E] focus:outline-none focus:ring-2 focus:ring-[#0A383E]/15"
                  >
                    {MEETING_POINTS.map((point) => (
                      <option key={point} value={point}>
                        {point}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selector del método para liquidar el 50% restante (Visible solo si pago es 50%) */}
                {paymentMode === '50' && (
                  <div>
                    <span className="block text-sm font-semibold text-[#0A383E]">
                      ¿Cómo prefieres liquidar el 50% restante al entregar? *
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2">
                      <label
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                          remainingPaymentMethod === 'transferencia'
                            ? 'border-[#0A383E] bg-[#FAF6F1] ring-1 ring-[#0A383E]/15'
                            : 'border-[#E4D4C3] bg-white hover:border-[#804708]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="remainingPaymentMethod"
                          value="transferencia"
                          checked={remainingPaymentMethod === 'transferencia'}
                          onChange={() =>
                            setRemainingPaymentMethod('transferencia')
                          }
                          className="h-4 w-4 shrink-0 accent-[#0A383E]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0A383E] sm:text-sm">
                            <Smartphone
                              className="h-3.5 w-3.5 shrink-0 text-[#804708]"
                              aria-hidden="true"
                            />
                            <span>
                              Transferencia digital / Mercado Pago (Recomendado)
                            </span>
                          </div>
                        </div>
                      </label>

                      <label
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                          remainingPaymentMethod === 'terminal'
                            ? 'border-[#0A383E] bg-[#FAF6F1] ring-1 ring-[#0A383E]/15'
                            : 'border-[#E4D4C3] bg-white hover:border-[#804708]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="remainingPaymentMethod"
                          value="terminal"
                          checked={remainingPaymentMethod === 'terminal'}
                          onChange={() => setRemainingPaymentMethod('terminal')}
                          className="h-4 w-4 shrink-0 accent-[#0A383E]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0A383E] sm:text-sm">
                            <CreditCard
                              className="h-3.5 w-3.5 shrink-0 text-[#804708]"
                              aria-hidden="true"
                            />
                            <span>
                              Terminal punto de venta (Tarjeta débito/crédito al
                              recibir)
                            </span>
                          </div>
                        </div>
                      </label>

                      <label
                        className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 transition-colors ${
                          remainingPaymentMethod === 'efectivo'
                            ? 'border-[#0A383E] bg-[#FAF6F1]'
                            : 'border-[#E4D4C3]/80 bg-white/75 hover:border-[#804708]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="remainingPaymentMethod"
                          value="efectivo"
                          checked={remainingPaymentMethod === 'efectivo'}
                          onChange={() => setRemainingPaymentMethod('efectivo')}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#0A383E]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#4F433B]">
                            <Banknote
                              className="h-3.5 w-3.5 shrink-0 text-[#804708]/80"
                              aria-hidden="true"
                            />
                            <span>Efectivo (Última instancia)</span>
                          </div>
                          <p className="mt-0.5 text-[11px] leading-snug text-[#6E5A4F]">
                            Preferimos pagos digitales para facilitar tus recibos y
                            facturación, pero aceptamos efectivo exacto si lo
                            necesitas.
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>
                )}

                {/* Presentación del pan */}
                <div>
                  <span className="block text-sm font-medium text-[#0A383E]">
                    ¿Cómo prefieres tu pan de masa madre?
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {(['Entero', 'Rebanado'] as const).map((option) => {
                      const isSelected = breadPresentation === option;
                      return (
                        <label
                          key={option}
                          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                            isSelected
                              ? 'border-[#0A383E] bg-[#FAF6F1] text-[#0A383E] ring-1 ring-[#0A383E]/15'
                              : 'border-[#E4D4C3] bg-white text-[#4F433B] hover:border-[#804708]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="breadPresentation"
                            value={option}
                            checked={isSelected}
                            onChange={() => setBreadPresentation(option)}
                            className="h-4 w-4 shrink-0 accent-[#0A383E]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900"
                  >
                    <div className="flex items-start gap-2 font-medium">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                      <span>{formError}</span>
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Resumen con desglose de anticipo del 50% y botones de acción abajo */}
        {items.length > 0 && (
          <div className="border-t border-[#E4D4C3] bg-[#F2E6D8] px-5 py-3.5 sm:px-6 sm:py-4">
            <div className="space-y-2 text-xs sm:text-sm">
              {/* Modalidad de pago en Mercado Pago */}
              <div>
                <span className="block pb-1.5 font-semibold text-[#0A383E]">
                  Modalidad de pago en Mercado Pago
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMode('50')}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-colors ${
                      paymentMode === '50'
                        ? 'border-[#0A383E] bg-[#FAF6F1] font-bold text-[#0A383E] ring-1 ring-[#0A383E]/15'
                        : 'border-[#E4D4C3] bg-white text-[#4F433B] hover:border-[#804708]'
                    }`}
                  >
                    <span className="text-xs">Anticipo 50%</span>
                    <span className="mt-0.5 text-xs font-bold tabular-nums text-[#804708]">
                      {formatMXN(depositAmount)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMode('100')}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-colors ${
                      paymentMode === '100'
                        ? 'border-[#0A383E] bg-[#FAF6F1] font-bold text-[#0A383E] ring-1 ring-[#0A383E]/15'
                        : 'border-[#E4D4C3] bg-white text-[#4F433B] hover:border-[#804708]'
                    }`}
                  >
                    <span className="text-xs">Pago completo 100%</span>
                    <span className="mt-0.5 text-xs font-bold tabular-nums text-[#804708]">
                      {formatMXN(total)}
                    </span>
                    <span className="mt-0.5 text-[10px] font-medium text-[#0A383E]/80">
                      Entrega express
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex justify-between text-[#4F433B] pt-1">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatMXN(subtotal)}</span>
              </div>
              <div className="flex justify-between border-t border-[#E4D4C3] pt-1.5 text-sm font-semibold text-[#0A383E] sm:text-base">
                <span>Total ($ MXN)</span>
                <span className="tabular-nums">{formatMXN(total)}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#FAF6F1] px-2.5 py-1.5 text-xs sm:text-sm">
                <span className="font-semibold text-[#0A383E]">
                  {paymentMode === '100'
                    ? 'Total a pagar hoy (100% vía Mercado Pago):'
                    : 'Anticipo requerido hoy (50% vía Mercado Pago):'}
                </span>
                <span className="font-bold text-[#0A383E] tabular-nums whitespace-nowrap pl-2">
                  {formatMXN(paymentMode === '100' ? total : depositAmount)}
                </span>
              </div>
            </div>

            <div className="mt-3">
              {isBelowMinOrder && (
                <div
                  role="status"
                  className="mb-2.5 flex items-start gap-2 rounded-xl border border-[#804708]/35 bg-[#FAF6F1] px-3 py-2.5 text-xs leading-relaxed text-[#0A383E]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#804708]"
                    aria-hidden="true"
                  />
                  <span>
                    El pedido mínimo para entrega es de{' '}
                    <strong className="tabular-nums">$130.00 MXN</strong>. Te
                    faltan{' '}
                    <strong className="tabular-nums">
                      ${missingForMinOrder.toFixed(2)} MXN
                    </strong>{' '}
                    (¡agrega unos buns, nuestro Paquete de 3 Mini Hogazas o el
                    Paquete Degustación!).
                  </span>
                </div>
              )}
              <button
                type="submit"
                form="checkout-form"
                disabled={isSubmitting || isBelowMinOrder}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#804708] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6A3A06] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#804708]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Conectando con Mercado Pago...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <span>Pagar</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Modal obligatorio de confirmación de condiciones previo al pago */}
      {pendingConfirmOrder && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-3 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prepayment-terms-title"
        >
          <div
            className="fixed inset-0 bg-[#0A383E]/60 backdrop-blur-[2px]"
            onClick={() => {
              if (!isSubmitting) setPendingConfirmOrder(null);
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 my-auto w-full max-w-lg rounded-2xl border-2 border-[#804708] bg-[#FAF6F1] p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#804708]">
                  Antes de continuar con tu pago
                </p>
                <h3
                  id="prepayment-terms-title"
                  className="mt-1 font-serif text-xl font-semibold text-[#0A383E] sm:text-2xl"
                >
                  Confirma las condiciones de tu pedido
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPendingConfirmOrder(null)}
                disabled={isSubmitting}
                aria-label="Cerrar aviso de condiciones"
                className="rounded-full p-1.5 text-[#4F433B] transition-colors hover:bg-[#F2E6D8] hover:text-[#0A383E] disabled:opacity-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Resumen de entrega elegida */}
            <div className="mt-3.5 rounded-xl border border-[#E4D4C3] bg-[#F2E6D8] px-3.5 py-2.5 text-xs font-medium text-[#0A383E] sm:text-sm">
              {formatDeliveryDayLabel(pendingConfirmOrder.deliveryDate)} ·{' '}
              {pendingConfirmOrder.meetingPoint} ·{' '}
              {pendingConfirmOrder.paymentMode === '100'
                ? 'Pago total 100% por adelantado'
                : REMAINING_PAYMENT_SHORT_LABELS[
                    pendingConfirmOrder.remainingPaymentMethod
                  ]}
            </div>

            {/* 3 puntos clave de condiciones */}
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4F433B] sm:text-sm">
              <li className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#804708]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#0A383E]">
                    Horneado exclusivo para ti:
                  </strong>{' '}
                  Tu pan entra a fermentación 48 hrs antes solo para tu pedido;
                  por eso el anticipo del 50% no es reembolsable en
                  cancelaciones.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#804708]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#0A383E]">Logística de ruta:</strong>{' '}
                  Para asegurar que tu pan llegue fresco y puntual, una vez
                  confirmado tu ticket no realizamos modificaciones de
                  productos, punto de entrega ni forma de liquidación. Cualquier
                  cambio extraordinario está sujeto a disponibilidad y tiene un
                  cargo adicional fijo de $40 MXN.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#804708]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#0A383E]">Entrega puntual:</strong>{' '}
                  Te esperamos puntualmente a las 6:00 PM en el punto
                  seleccionado.
                </span>
              </li>
            </ul>

            {/* Casilla obligatoria de aceptación */}
            <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#804708]/35 bg-[#F2E6D8]/65 p-3 text-xs font-semibold text-[#0A383E]">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#804708]"
              />
              <span>
                He leído y acepto las condiciones del pedido (anticipo no
                reembolsable y cargo de $40 MXN por cambios posteriores).
              </span>
            </label>

            {modalError && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                <span>{modalError}</span>
              </div>
            )}

            <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => setPendingConfirmOrder(null)}
                disabled={isSubmitting}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-[#0A383E] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A383E] transition-colors hover:bg-[#F2E6D8] disabled:opacity-50"
              >
                Revisar pedido
              </button>

              <button
                type="button"
                onClick={handleConfirmAndPayMercadoPago}
                disabled={!termsAccepted || isSubmitting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#804708] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6A3A06] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#804708]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Conectando...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <span>Aceptar e ir a Mercado Pago</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
