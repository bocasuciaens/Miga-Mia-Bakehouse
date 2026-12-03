import React, { useState } from 'react';
import type { MenuFilterType } from './MenuSection';

interface HeroProps {
  onSelectCategoryAndScroll: (filter: MenuFilterType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategoryAndScroll }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-20"
    >
      {/* Contenedor de la imagen principal con título superpuesto */}
      <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#E4D4C3] bg-[#143632] px-6 py-12 text-center sm:min-h-[460px]">
        {!heroImgFailed && (
          <img
            src="/assets/aistudio/23dcdfe0043dbaf15bdbc508faeeeab4_249a792a.jpg"
            alt="Hogazas artesanales de pan de masa madre rebanadas sobre rejilla"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* Degradado oscuro sutil para legibilidad */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/45 to-black/35"
          aria-hidden="true"
        />

        {/* Etiqueta y título centrados encima de la imagen */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4D4C3]/80 bg-[#FAF6F0]/90 px-4 py-1.5 text-xs font-semibold text-[#143632] shadow-xs backdrop-blur-xs sm:text-sm">
            <span aria-hidden="true">📍</span>
            <span>Ensenada, Baja California</span>
          </span>

          <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.12] tracking-tight drop-shadow-sm sm:text-5xl lg:text-[3.4rem]">
            <span className="text-white">Pan de fermentación lenta, </span>
            <span className="text-[#E8A96B]">100% artesanal</span>
          </h1>
        </div>
      </div>

      {/* Debajo de la imagen sobre el fondo crema #FAF6F0 */}
      <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center text-center sm:mt-10">
        <p className="text-base leading-relaxed text-[#4F433B] sm:text-lg">
          Masa madre y bollería horneadas a mano en Ensenada. Haz tu pedido con
          48 hrs de anticipación y recíbelo fresco a domicilio.
        </p>

        {/* Dos botones pill centrados */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 text-center">
          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('masa-madre')}
            className="inline-flex items-center justify-center rounded-full bg-[#8C5220] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#734218] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5220] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
          >
            Pan de Masa Madre
          </button>

          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('bolleria')}
            className="inline-flex items-center justify-center rounded-full border-2 border-[#143632] bg-transparent px-7 py-3 text-sm font-semibold text-[#143632] whitespace-nowrap transition-colors duration-150 hover:bg-[#143632] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
          >
            Repostería Artesanal
          </button>
        </div>

        <p className="mx-auto mt-5 flex flex-col items-center justify-center gap-0.5 text-center text-xs font-medium text-[#5C4E44] sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">📅</span>
            <span>Pedidos con 48 hrs de anticipación</span>
          </span>
          <span>Entregas jueves y domingos 6:00 PM</span>
        </p>
      </div>
    </section>
  );
};
