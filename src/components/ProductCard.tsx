import React, { useState } from 'react';
import { Check, Plus, Wheat } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPriceCompact } from '../utils/orderHelpers';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variantId: string) => void;
  imageAspectClass?: string;
  compactLayout?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  imageAspectClass = 'aspect-square sm:aspect-[4/3]',
  compactLayout = false,
}) => {
  const defaultVariantId = product.variants[0]?.id ?? '';
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariantId);
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ||
    product.variants[0];

  const displayImage = activeVariant?.image || product.image;
  const displayDescription = activeVariant?.description || product.description;
  const displayPrice = activeVariant ? activeVariant.price : 0;
  const showVariantButtons = !compactLayout && product.variants.length > 0;

  const handleAdd = () => {
    onAddToCart(product, activeVariant.id);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1100);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4D4C3] bg-[#F3E8DC] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Fotografía del producto */}
      <div
        className={`relative w-full shrink-0 overflow-hidden rounded-2xl bg-[#EADBC9] ${imageAspectClass}`}
      >
        {!imgFailed ? (
          <img
            src={displayImage}
            alt={product.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full rounded-2xl object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F3E8DC] p-4 text-center">
            <Wheat className="h-8 w-8 text-[#8C5220]" aria-hidden="true" />
            <span className="font-serif text-sm font-medium text-[#143632]">
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Contenido de la tarjeta con altura uniforme y espaciado móvil compacto */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
        <div>
          {compactLayout && (
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C5220] sm:text-[11px]">
              1 PIEZA
            </p>
          )}
          <h4
            className={`font-serif text-sm font-bold leading-tight text-[#143632] sm:text-lg ${
              compactLayout ? 'mt-0.5' : ''
            }`}
          >
            {product.name}
          </h4>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4F433B] sm:mt-2 sm:text-sm">
            {displayDescription}
          </p>
        </div>

        <div className="mt-3 flex flex-1 flex-col justify-end gap-3 sm:mt-4">
          {/* Selector de tamaño o sabor */}
          {showVariantButtons && product.category === 'masa-madre' && (
            <div
              className="flex flex-wrap justify-center gap-1 sm:grid sm:w-full sm:grid-cols-2 sm:gap-2"
              role="radiogroup"
              aria-label={`Tamaños de ${product.name}`}
            >
              {product.variants.map((variant) => {
                const isSelected = variant.id === activeVariant.id;
                const lastSpace = variant.label.lastIndexOf(' ');
                const sizeName =
                  lastSpace > 0
                    ? variant.label.slice(0, lastSpace)
                    : variant.label;
                const weightLabel =
                  lastSpace > 0 ? variant.label.slice(lastSpace + 1) : '';

                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelectedVariantId(variant.id);
                      setImgFailed(false);
                    }}
                    className={`flex flex-col items-center justify-center rounded-xl px-1.5 py-1 text-center text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143632] sm:px-2.5 sm:py-1.5 sm:text-xs ${
                      isSelected
                        ? 'bg-[#143632] text-white'
                        : 'border border-[#E4D4C3] bg-[#FAF6F0] text-[#143632] hover:border-[#8C5220]'
                    }`}
                  >
                    <span className="font-bold leading-tight">{sizeName}</span>
                    {weightLabel && (
                      <span
                        className={`mt-0.5 text-[10px] font-medium leading-tight tabular-nums sm:text-[11px] ${
                          isSelected ? 'text-[#E8DFD3]' : 'text-[#6E5A4F]'
                        }`}
                      >
                        {weightLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {showVariantButtons && product.category !== 'masa-madre' && (
            <div
              className="flex flex-wrap justify-center gap-1.5 sm:gap-2"
              role="radiogroup"
              aria-label={`Opciones de ${product.name}`}
            >
              {product.variants.map((variant) => {
                const isSelected = variant.id === activeVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelectedVariantId(variant.id);
                      setImgFailed(false);
                    }}
                    className={`rounded-full px-1.5 py-1 text-[11px] font-semibold whitespace-nowrap text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143632] sm:px-2.5 sm:py-1.5 sm:text-xs ${
                      isSelected
                        ? 'bg-[#143632] text-white'
                        : 'border border-[#E4D4C3] bg-[#FAF6F0] text-[#143632] hover:border-[#8C5220]'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Precio y botón + Agregar centrados en móvil y en fila en sm+ */}
          <div className="mt-auto flex flex-col items-center gap-2 border-t border-[#E4D4C3] pt-2 text-center sm:mt-4 sm:flex-row sm:justify-between sm:pt-3">
            <span className="font-serif text-base font-bold text-[#143632] whitespace-nowrap shrink-0 tabular-nums sm:text-lg">
              {formatPriceCompact(displayPrice)}
            </span>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex w-full items-center justify-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5220] sm:w-auto sm:px-4 sm:py-2 sm:text-sm ${
                justAdded
                  ? 'bg-[#143632]'
                  : 'bg-[#8C5220] hover:bg-[#734218]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Agregado</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Agregar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
