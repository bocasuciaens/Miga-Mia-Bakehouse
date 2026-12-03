export const WHATSAPP_NUMBER = '525631729519';
export const WHATSAPP_DISPLAY = '56 3172 9519';
export const COSTO_ENVIO = 0;
export const MEETING_POINTS = [
  'Plaza Misión',
  'Plaza Sendero',
  'Macroplaza',
  'Parque Revolución',
] as const;
export type MeetingPoint = (typeof MEETING_POINTS)[number];
export const PENDING_ORDER_STORAGE_KEY = 'migamia_pending_order';
export const CART_STORAGE_KEY = 'migamia_carrito';
export const WHOLESALE_STORAGE_KEY = 'migamia_registro_mayoreo';
export const MIN_ADVANCE_HOURS = 48;
