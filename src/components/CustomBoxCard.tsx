import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { BUN_FLAVORS, type CartItem } from '../data/products';

interface CustomBoxCardProps {
  onAddCustomItem: (item: CartItem) => void;
}

const CUSTOM_BOX_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_v9tu63v9tu63v9tu_5f5e1c90.jpg';

const BUN_COLLAGE_IMAGES = [
  {
    src: '/assets/aistudio/24daa793e3a1d948869f1f58125fb13d_a59d8fb5.jpg',
    alt: 'Bun artesanal trenzado de arándanos',
  },
  {
    src: '/assets/aistudio/74a27f6e18ec5aaaa9bfabb9c84994f2_9a278ad9.jpg',
    alt: 'Bun artesanal trenzado de chocolate',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_v9tu63v9tu63v9tu_5f5e1c90.jpg',
    alt: 'Bun artesanal de queso gratinado y hierbas',
  },
  {
    src: '/assets/aistudio/bun-canela.jpg',
    alt: 'Bun artesanal trenzado dorado de canela',
  },
] as const;

export const CustomBoxCard: React.FC<CustomBoxCardProps> = ({
  onAddCustomItem,
}) => {
  const [mixFlavors, setMixFlavors] = useState<[string, string, string, string]>([
    BUN_FLAVORS[0],
    BUN_FLAVORS[1],
    BUN_FLAVORS[2],
    BUN_FLAVORS[3],
  ]);
  const [justAdded, setJustAdded] = useState(false);

  const handleMixChange = (index: number, value: string) => {
    setMixFlavors((prev) => {
      const next = [...prev] as [string, string, string, string];
      next[index] = value;
      return next;
    });
  };

  const handleAdd = () => {
    const variantLabel = `Combinado: ${mixFlavors.join(', ')}`;
    const key = `caja-4-buns:mix:${mixFlavors.join('|')}`;

    onAddCustomItem({
      key,
      productId: 'caja-4-buns',
      variantId: 'mix',
      variantLabel,
      name: 'Caja de 4 Buns a tu gusto',
      unitPrice: 175,
      quantity: 1,
      image: CUSTOM_BOX_IMAGE,
      meta: {
        mode: 'mix',
        flavors: mixFlavors,
      },
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4D4C3] bg-[#F3E8DC] p-3 sm:p-5">
      {/* Collage 2x2 de los 4 sabores de buns artesanales */}
      <div className="grid aspect-[16/10] w-full shrink-0 grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-xl bg-[#EADBC9] p-1">
        {BUN_COLLAGE_IMAGES.map((item) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="h-full w-full rounded-lg object-cover"
          />
        ))}
      </div>

      {/* Texto, 4 selectores, precio y + Agregar */}
      <div className="mt-3 flex flex-1 flex-col justify-between gap-3 sm:mt-4 sm:gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C5220] sm:text-xs">
            ARMA TU CAJA
          </p>
          <h3 className="mt-0.5 font-serif text-sm font-bold leading-tight text-[#143632] sm:mt-1 sm:text-xl">
            Caja de 4 Buns a tu gusto
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4F433B] sm:mt-2 sm:text-sm">
            Arma tu caja combinando 4 buns de los sabores que prefieras
          </p>

          {/* 4 selectores individuales: 1 col en móvil muy angosto, 2x2 desde sm+ */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-2 sm:gap-3">
            {mixFlavors.map((selected, idx) => (
              <div key={idx} className="min-w-0">
                <label
                  htmlFor={`box-mix-${idx}`}
                  className="block text-[11px] font-semibold leading-tight text-[#143632] sm:text-xs"
                >
                  Bun {idx + 1}
                </label>
                <select
                  id={`box-mix-${idx}`}
                  value={selected}
                  onChange={(e) => handleMixChange(idx, e.target.value)}
                  className="mt-1 w-full min-w-0 truncate rounded-xl border border-[#E4D4C3] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#143632] focus:border-[#143632] focus:outline-none focus:ring-2 focus:ring-[#143632]/15 sm:px-3 sm:py-2 sm:text-sm"
                >
                  {BUN_FLAVORS.map((flavor) => (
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
        <div className="mt-auto flex flex-col items-center gap-2 border-t border-[#E4D4C3] pt-2.5 text-center sm:flex-row sm:justify-between sm:pt-3.5">
          <span className="font-serif text-base font-bold text-[#143632] whitespace-nowrap tabular-nums sm:text-xl">
            $175 MXN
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
