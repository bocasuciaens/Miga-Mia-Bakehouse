import React from 'react';
import { CalendarClock, ShoppingBag, Snowflake, Truck } from 'lucide-react';

const STEPS = [
  {
    number: '1',
    icon: ShoppingBag,
    title: 'Elige tus panes y tamaños',
    description:
      'Arma tu pedido desde el menú con la presentación que prefieras.',
  },
  {
    number: '2',
    icon: CalendarClock,
    title: 'Agenda con 48 hrs de anticipación',
    description:
      'Horneamos sobre pedido para entregar los jueves y domingos a las 6:00 PM.',
  },
  {
    number: '3',
    icon: Truck,
    title: 'Recoge en nuestros 4 puntos de entrega',
    description:
      'Entregas a las 6:00 PM en Plaza Misión, Plaza Sendero, Macroplaza y Parque Revolución en Ensenada.',
  },
];

export const HowToOrderSection: React.FC = () => {
  return (
    <section
      id="como-pedir"
      className="border-t border-[#E4D4C3] bg-[#FAF6F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado centrado */}
        <div className="mx-auto flex flex-col items-center justify-center text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#8C5220]">
            CÓMO PEDIR
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#143632] sm:text-4xl">
            Tres pasos y listo
          </h2>
        </div>

        {/* 3 tarjetas redondeadas con borde sutil */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col rounded-2xl border border-[#E4D4C3] bg-white/80 p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E4D4C3] bg-[#FAF6F0] text-[#143632]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-serif text-4xl font-semibold text-[#8C5220] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#143632]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4F433B]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Banner ancho inferior color arena (#F3E8DC) */}
        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-[#E4D4C3] bg-[#F3E8DC] p-6 sm:flex-row sm:items-center sm:px-8">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E4D4C3] bg-white text-[#143632]">
            <Snowflake className="h-5 w-5 text-[#8C5220]" aria-hidden="true" />
          </div>
          <p className="text-sm leading-relaxed text-[#143632] sm:text-base">
            <strong className="font-bold">Conservación:</strong>{' '}
            Conservar en lugar fresco y seco. Para conservar por más de 7 días,
            recomendamos rebanar y congelar en bolsa hermética.
          </p>
        </div>
      </div>
    </section>
  );
};
