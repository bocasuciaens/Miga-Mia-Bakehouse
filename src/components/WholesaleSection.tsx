import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { WHOLESALE_STORAGE_KEY } from '../config/store';
import { buildWholesaleWhatsAppUrl } from '../utils/orderHelpers';

export const WholesaleSection: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [estimatedVolume, setEstimatedVolume] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (
      !businessName.trim() ||
      !contactName.trim() ||
      !phone.trim() ||
      !estimatedVolume.trim()
    ) {
      setErrorMessage(
        'Por favor completa los 4 campos para enviar tu solicitud de muestras y precios.'
      );
      return;
    }

    const record = {
      businessName: businessName.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      estimatedVolume: estimatedVolume.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(WHOLESALE_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }

    const url = buildWholesaleWhatsAppUrl(record);
    setGeneratedUrl(url);

    // Abre WhatsApp mediante enlace real sin usar window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="mayoreo" className="bg-[#143632] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Columna Izquierda */}
          <div className="mx-auto flex flex-col items-center justify-center text-center lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#8C5220] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
              PRÓXIMAMENTE
            </span>

            <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Venta a Restaurantes y Cafeterías
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#E6DDD1]">
              ¿Tienes un negocio gastronómico en Ensenada? Regístrate para
              recibir muestras y precios de mayoreo de nuestro pan de masa
              madre.
            </p>
          </div>

          {/* Columna Derecha: Tarjeta con borde sutil traslúcido */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="wholesale-business"
                    className="block text-sm font-medium text-[#FAF6F0]"
                  >
                    Nombre del restaurante / cafetería
                  </label>
                  <input
                    id="wholesale-business"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Ej. Café del Puerto"
                    className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#143632] placeholder:text-[#7D7067] focus:outline-none focus:ring-2 focus:ring-[#8C5220]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wholesale-contact"
                    className="block text-sm font-medium text-[#FAF6F0]"
                  >
                    Contacto
                  </label>
                  <input
                    id="wholesale-contact"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Tu nombre"
                    className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#143632] placeholder:text-[#7D7067] focus:outline-none focus:ring-2 focus:ring-[#8C5220]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wholesale-phone"
                    className="block text-sm font-medium text-[#FAF6F0]"
                  >
                    WhatsApp
                  </label>
                  <input
                    id="wholesale-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 646 123 4567"
                    className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#143632] placeholder:text-[#7D7067] focus:outline-none focus:ring-2 focus:ring-[#8C5220]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="wholesale-volume"
                    className="block text-sm font-medium text-[#FAF6F0]"
                  >
                    Volumen estimado (ej. 20 panes por semana)
                  </label>
                  <input
                    id="wholesale-volume"
                    type="text"
                    required
                    value={estimatedVolume}
                    onChange={(e) => setEstimatedVolume(e.target.value)}
                    placeholder="Ej. 20 hogazas y 30 buns por semana"
                    className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#143632] placeholder:text-[#7D7067] focus:outline-none focus:ring-2 focus:ring-[#8C5220]"
                  />
                </div>
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-300/40 bg-red-950/60 px-4 py-2.5 text-sm text-red-100"
                >
                  {errorMessage}
                </p>
              )}

              {generatedUrl && (
                <div className="mt-4 flex flex-col gap-2 rounded-xl border border-emerald-300/30 bg-emerald-950/50 p-3.5 text-sm text-emerald-100 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                    <span>Registro guardado y listo en WhatsApp.</span>
                  </div>
                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white underline underline-offset-2"
                  >
                    Abrir WhatsApp
                  </a>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8C5220] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#734218] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Quiero muestras y precios</span>
                </button>
              </div>

              <p className="mt-3 text-center text-xs text-[#D6CEC2]">
                Guardamos tu registro y abrimos WhatsApp para enviarlo a
                Miga'mía.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
