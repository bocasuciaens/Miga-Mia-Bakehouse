import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  BUN_FLAVORS,
  MINI_POUND_CAKE_FLAVORS,
  PACK_HOGAZA_FLAVORS,
  type CartItem,
} from '../data/products';

interface TastingPackCardProps {
  onAddCustomItem: (item: CartItem) => void;
}

const TASTING_PACK_IMAGE =
  '/assets/aistudio/bb6dd3724baa436c9e42d4ef938960cd_bd67f2d9.jpg';

export const TastingPackCard: React.FC<TastingPackCardProps> = ({
  onAddCustomItem,
}) => {
  const [hogaza, setHogaza] = useState<string>(PACK_HOGAZA_FLAVORS[0]);
  const [bun, setBun] = useState<string>(BUN_FLAVORS[0]);
  const [poundCake, setPoundCake] = useState<string>(MINI_POUND_CAKE_FLAVORS[0]);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    const key = `pack-degustacion:${hogaza}|${bun}|${poundCake}`;
    onAddCustomItem({
      key,
      productId: 'pack-degustacion',
      variantId: `${hogaza}|${bun}|${poundCake}`,
      variantLabel: `Hogaza: ${hogaza} · Bun: ${bun} · Mini Pound Cake: ${poundCake}`,
      name: 'Pack de Degustación',
      unitPrice: 130,
      quantity: 1,
      image: TASTING_PACK_IMAGE,
      meta: {
        hogaza,
        bun,
        poundCake,
      },
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4D4C3] bg-[#F3E8DC] p-3 sm:p-5">
      {/* Imagen superior proporcional */}
      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-[#EADBC9]">
        <img
          src={TASTING_PACK_IMAGE}
          alt="Pack de Degustación con hogaza individual de masa madre, bun y mini pound cake"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Texto, 3 selectores, precio y + Agregar */}
      <div className="mt-3 flex flex-1 flex-col justify-between gap-3 sm:mt-4 sm:gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C5220] sm:text-xs">
            IDEAL PARA PROBAR
          </p>
          <h3 className="mt-0.5 font-serif text-sm font-bold leading-tight text-[#143632] sm:mt-1 sm:text-xl">
            Pack de Degustación
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4F433B] sm:mt-2 sm:text-sm">
            Una hogaza individual, un bun y un mini pound cake. Elige tus tres
            sabores y prueba un poco de todo.
          </p>

          {/* 3 selectores desplegables */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:gap-3 lg:grid-cols-3">
            <div className="min-w-0">
              <label
                htmlFor="pack-hogaza"
                className="block text-[11px] font-semibold leading-tight text-[#143632] sm:text-xs"
              >
                Elige tu Hogaza (200g)
              </label>
              <select
                id="pack-hogaza"
                value={hogaza}
                onChange={(e) => setHogaza(e.target.value)}
                className="mt-1 w-full min-w-0 truncate rounded-xl border border-[#E4D4C3] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#143632] focus:border-[#143632] focus:outline-none focus:ring-2 focus:ring-[#143632]/15 sm:px-3 sm:py-2 sm:text-sm"
              >
                {PACK_HOGAZA_FLAVORS.map((flavor) => (
                  <option key={flavor} value={flavor}>
                    {flavor}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="pack-bun"
                className="block text-[11px] font-semibold leading-tight text-[#143632] sm:text-xs"
              >
                Elige tu Bun
              </label>
              <select
                id="pack-bun"
                value={bun}
                onChange={(e) => setBun(e.target.value)}
                className="mt-1 w-full min-w-0 truncate rounded-xl border border-[#E4D4C3] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#143632] focus:border-[#143632] focus:outline-none focus:ring-2 focus:ring-[#143632]/15 sm:px-3 sm:py-2 sm:text-sm"
              >
                {BUN_FLAVORS.map((flavor) => (
                  <option key={flavor} value={flavor}>
                    {flavor}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="pack-mini-pound-cake"
                className="block text-[11px] font-semibold leading-tight text-[#143632] sm:text-xs"
              >
                Mini Pound Cake
              </label>
              <select
                id="pack-mini-pound-cake"
                value={poundCake}
                onChange={(e) => setPoundCake(e.target.value)}
                className="mt-1 w-full min-w-0 truncate rounded-xl border border-[#E4D4C3] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#143632] focus:border-[#143632] focus:outline-none focus:ring-2 focus:ring-[#143632]/15 sm:px-3 sm:py-2 sm:text-sm"
              >
                {MINI_POUND_CAKE_FLAVORS.map((flavor) => (
                  <option key={flavor} value={flavor}>
                    {flavor}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Precio y botón + Agregar */}
        <div className="mt-auto flex flex-col items-center gap-2 border-t border-[#E4D4C3] pt-2.5 text-center sm:flex-row sm:justify-between sm:pt-3.5">
          <span className="font-serif text-base font-bold text-[#143632] whitespace-nowrap tabular-nums sm:text-xl">
            $130 MXN
          </span>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex h-9 w-full items-center justify-center gap-1 rounded-full px-3 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5220] sm:h-10 sm:w-auto sm:px-5 sm:text-sm ${
              justAdded
                ? 'bg-[#143632]'
                : 'bg-[#8C5220] hover:bg-[#734218]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Agregado</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Agregar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
