import React from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../config/store';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E4D4C3] bg-[#F3E8DC] py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Izquierda: Logotipo apilado de Miga'mía Bakehouse */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src="/assets/aistudio/logo-footer-transparent.png"
            alt="Miga'mía Bakehouse"
            referrerPolicy="no-referrer"
            className="h-24 w-auto object-contain sm:h-28"
          />
        </div>

        {/* Centro: Facebook, WhatsApp y Ensenada, B.C. */}
        <div className="flex flex-col items-center gap-2.5 text-sm font-medium text-[#143632]">
          <a
            href="https://www.facebook.com/migamia.ens"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#8C5220]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-current text-[#8C5220]"
              aria-hidden="true"
            >
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
            <span>/migamia.ens</span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#8C5220]"
          >
            <MessageCircle className="h-4 w-4 text-[#8C5220]" aria-hidden="true" />
            <span>WhatsApp {WHATSAPP_DISPLAY}</span>
          </a>

          <p className="inline-flex items-center gap-2 text-[#4F433B]">
            <MapPin className="h-4 w-4 text-[#8C5220]" aria-hidden="true" />
            <span>Ensenada, B.C.</span>
          </p>
        </div>

        {/* Derecha: Insignia de alérgenos y texto pequeño */}
        <div className="flex flex-col items-center gap-2.5 text-center md:items-end md:text-right">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8C5220] bg-[#FAF6F0] px-4 py-1.5 text-xs font-semibold text-[#143632]">
            <span aria-hidden="true">🌾</span>
            <span>Alérgenos: Contiene gluten</span>
          </span>
          <p className="text-xs text-[#4F433B]">
            Pedidos con 48 hrs de anticipación · Entregas jueves y domingos 6:00
            PM en Ensenada
          </p>
        </div>
      </div>
    </footer>
  );
};
