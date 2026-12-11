import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  MINI_HOGAZA_FLAVORS,
  MINI_HOGAZAS_PACK_PRICE,
  type CartItem,
} from '../data/products';

interface MiniLoavesPackCardProps {
  onAddCustomItem: (item: CartItem) => void;
}

const MINI_LOAVES_IMAGE =
  '/assets/aistudio/501b0db219d2f4a1cee9f263f21977a8_152e62ba.jpg';

export const MiniLoavesPackCard: React.FC<MiniLoavesPackCardProps> = ({
  onAddCustomItem,
}) => {
  const [flavors, setFlavors] = useState<[string, string, string]>([
    MINI_HOGAZA_FLAVORS[0],
    MINI_HOGAZA_FLAVORS[1],
    MINI_HOGAZA_FLAVORS[2],
  ]);
  const [justAdded, setJustAdded] = useState(false);

  const handleFlavorChange = (index: number, value: string) => {
    setFlavors((prev) => {
      const next = [...prev] as [string, string, string];
      next[index] = value;
      return next;
    });
  };

  const handleAdd = () => {
    const key = `paquete-3-mini-hogazas:${flavors.join('|')}`;
    const variantLabel = `1: ${flavors[0]} · 2: ${flavors[1]} · 3: ${flavors[2]}`;

    onAddCustomItem({
      key,
      productId: 'paquete-3-mini-hogazas',
      variantId: 'pack-3',
      variantLabel,
      name: 'Paquete de 3 Mini Hogazas (200g c/u)',
      unitPrice: MINI_HOGAZAS_PACK_PRICE,
      quantity: 1,
      image: MINI_LOAVES_IMAGE,
      meta: {
        flavors: [...flavors],
      },
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E4D4C3] bg-[#F3E8DC] p-3 sm:p-5 lg:flex-row lg:items-center lg:gap-6">
      {/* Imagen proporcional */}
      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-[#EADBC9] lg:w-[34%] xl:w-[32%]">
        <img
          src={MINI_LOAVES_IMAGE}
          alt="Paquete de 3 Mini Hogazas de masa madre de 200g cada una"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Texto, 3 selectores de sabor, precio y + Agregar */}
      <div className="mt-3 flex flex-1 flex-col justify-between gap-3 sm:mt-4 sm:gap-4 lg:mt-0">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C5220] sm:text-xs">
            PAQUETE MINI · COMBINA O REPITE
          </p>
          <h3 className="mt-0.5 font-serif text-base font-bold leading-tight text-[#143632] sm:mt-1 sm:text-xl">
            Paquete de 3 Mini Hogazas (200g c/u)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4F433B] sm:mt-2 sm:text-sm">
            Elige 3 mini hogazas de masa madre de 200g cada una. Puedes combinar
            o repetir tus sabores favoritos.
          </p>

          {/* 3 selectores de sabor */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3">
            {flavors.map((selected, idx) => (
              <div key={idx} className="min-w-0">
                <label
                  htmlFor={`mini-hogaza-${idx}`}
                  className="block text-[11px] font-semibold leading-tight text-[#143632] sm:text-xs"
                >
                  Mini Hogaza {idx + 1}
                </label>
                <select
                  id={`mini-hogaza-${idx}`}
                  value={selected}
                  onChange={(e) => handleFlavorChange(idx, e.target.value)}
                  className="mt-1 w-full min-w-0 truncate rounded-xl border border-[#E4D4C3] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#143632] focus:border-[#143632] focus:outline-none focus:ring-2 focus:ring-[#143632]/15 sm:px-3 sm:py-2 sm:text-sm"
                >
                  {MINI_HOGAZA_FLAVORS.map((flavor) => (
                    <option key={flavor} value={flavor}>
                      {flavor}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Precio y botón + Agregar */}
        <div className="flex flex-col items-center gap-2 border-t border-[#E4D4C3] pt-2.5 text-center sm:flex-row sm:justify-between sm:pt-3.5">
          <span className="font-serif text-base font-bold text-[#143632] whitespace-nowrap tabular-nums sm:text-xl">
            $170.00 MXN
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
