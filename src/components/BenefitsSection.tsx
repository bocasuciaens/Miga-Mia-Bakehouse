import React from 'react';
import { Ban, Flame, HandHeart, Leaf, Wheat } from 'lucide-react';

const BENEFITS = [
  {
    icon: Wheat,
    title: 'Masa Madre Activa',
    description: 'Fermento vivo que alimentamos a diario.',
  },
  {
    icon: Flame,
    title: 'Horneado Lento',
    description: 'Fermentación larga para más sabor y mejor digestión.',
  },
  {
    icon: HandHeart,
    title: 'Hecho a Mano',
    description: 'Cada pieza se forma y hornea de manera artesanal.',
  },
  {
    icon: Leaf,
    title: 'Ingredientes Naturales',
    description: 'Harina, agua, sal y sabores reales.',
  },
  {
    icon: Ban,
    title: 'Sin Conservadores',
    description: 'Nada artificial, solo pan honesto.',
  },
];

export const BenefitsSection: React.FC = () => {
  return (
    <section
      id="beneficios"
      className="border-t border-[#E4D4C3] bg-[#F3E8DC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex flex-col items-center justify-center text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#8C5220]">
            BENEFICIOS
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#143632] sm:text-4xl">
            100% Masa Madre
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#E4D4C3] bg-white text-[#143632] shadow-xs">
                  <Icon className="h-7 w-7 text-[#8C5220]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#143632]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F433B]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
