import React from 'react';
import { PRODUCTS, type CartItem, type Product } from '../data/products';
import { CustomBoxCard } from './CustomBoxCard';
import { MiniLoavesPackCard } from './MiniLoavesPackCard';
import { ProductCard } from './ProductCard';
import { TastingPackCard } from './TastingPackCard';

export type MenuFilterType = 'todos' | 'masa-madre' | 'bolleria';

interface MenuSectionProps {
  activeFilter: MenuFilterType;
  onChangeFilter: (filter: MenuFilterType) => void;
  onAddToCart: (product: Product, variantId: string) => void;
  onAddCustomItem: (item: CartItem) => void;
}

const FILTER_OPTIONS: { id: MenuFilterType; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'masa-madre', label: 'Pan de Masa Madre' },
  { id: 'bolleria', label: 'Bollería' },
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  activeFilter,
  onChangeFilter,
  onAddToCart,
  onAddCustomItem,
}) => {
  const sourdoughProducts = PRODUCTS.filter((p) => p.category === 'masa-madre');
  const bunsProducts = PRODUCTS.filter(
    (p) => p.category === 'bolleria' && p.id.startsWith('buns-')
  );
  const wholePastryProducts = PRODUCTS.filter(
    (p) => p.category === 'bolleria' && !p.id.startsWith('buns-')
  );

  const showSourdough =
    activeFilter === 'todos' || activeFilter === 'masa-madre';
  const showPastry = activeFilter === 'todos' || activeFilter === 'bolleria';

  return (
    <section
      id="menu"
      className="border-t border-[#E4D4C3] bg-[#FAF6F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado del menú y pestañas filtro pill centrados */}
        <div className="mx-auto flex flex-col items-center justify-center gap-5 text-center">
          <div className="mx-auto flex flex-col items-center justify-center text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8C5220]">
              NUESTRO MENÚ
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#143632] sm:text-4xl">
              Elige tu pan favorito
            </h2>
          </div>

          {/* Tarjetas destacadas interactivas lado a lado arriba de los filtros */}
          <div className="grid w-full grid-cols-2 gap-3 text-left sm:gap-6">
            <TastingPackCard onAddCustomItem={onAddCustomItem} />
            <CustomBoxCard onAddCustomItem={onAddCustomItem} />
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2 text-center"
            role="tablist"
            aria-label="Filtrar menú por categoría"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeFilter(option.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143632] sm:px-5 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? 'bg-[#143632] text-white'
                      : 'border border-[#E4D4C3] bg-[#F3E8DC] text-[#143632] hover:border-[#8C5220]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-12 sm:space-y-14">

          {/* Sección PAN DE MASA MADRE */}
          {showSourdough && (
            <div>
              <div className="mx-auto mb-6 flex flex-col items-center justify-center gap-1.5 border-b border-[#E4D4C3] pb-4 text-center sm:mb-7">
                <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#143632] sm:text-3xl">
                  PAN DE MASA MADRE
                </h3>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8C5220]">
                  6 ESPECIALIDADES · 2 TAMAÑOS
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-6">
                {sourdoughProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>

              <div className="mt-4 sm:mt-6">
                <MiniLoavesPackCard onAddCustomItem={onAddCustomItem} />
              </div>
            </div>
          )}

          {/* Sección BOLLERÍA ARTESANAL */}
          {showPastry && (
            <div>
              <div className="mx-auto mb-6 flex flex-col items-center justify-center gap-1.5 border-b border-[#E4D4C3] pb-4 text-center sm:mb-7">
                <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#143632] sm:text-3xl">
                  BOLLERÍA ARTESANAL
                </h3>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8C5220]">
                  BUNS, POUND CAKE Y BABKA
                </span>
              </div>

              {/* Primera fila: Los 4 Buns */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
                {bunsProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    compactLayout
                  />
                ))}
              </div>

              {/* Segunda fila independiente: Pound Cake y Babka */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6">
                {wholePastryProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
