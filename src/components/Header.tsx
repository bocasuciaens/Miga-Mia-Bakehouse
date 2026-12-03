import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { href: '#menu', label: 'Menú' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#como-pedir', label: 'Cómo Pedir' },
  { href: '#mayoreo', label: 'Mayoreo' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavigate = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4D4C3] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:px-6 lg:px-8">
        {/* Izquierda: Botón pill Inicio compacto con menú desplegable */}
        <div className="relative flex shrink-0 items-center" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-1 rounded-full border border-[#E4D4C3] bg-[#F3E8DC] px-2.5 py-1 text-xs font-semibold text-[#143632] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8C5220] hover:text-[#8C5220] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143632] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-sm"
          >
            <span>Inicio</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-[#8C5220] transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <nav
              aria-label="Navegación principal"
              role="menu"
              className="absolute left-0 top-9 w-52 rounded-2xl border border-[#E4D4C3] bg-[#FAF6F0] p-1.5 shadow-lg sm:top-10"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#143632] whitespace-nowrap transition-colors duration-150 hover:bg-[#F3E8DC] hover:text-[#8C5220] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143632]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>

        {/* Centro: Logotipo horizontal Miga'mía Bakehouse */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="mx-auto inline-flex min-w-0 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143632]"
          aria-label="Miga'mía Bakehouse — Ir al inicio"
        >
          <img
            src="/assets/aistudio/logo-header-transparent.png"
            alt="Miga'mía Bakehouse"
            referrerPolicy="no-referrer"
            className="mx-auto h-10 w-auto object-contain sm:h-12"
          />
        </a>

        {/* Derecha: Botón circular verde bosque (#143632) del carrito */}
        <div className="flex shrink-0 items-center justify-end">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrito (${cartCount} artículos)`}
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#143632] text-white transition-colors duration-150 hover:bg-[#1D4B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5220] sm:h-10 sm:w-10"
          >
            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            <span
              className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#8C5220] text-[10px] font-bold leading-none text-white tabular-nums ring-2 ring-[#FAF6F0]"
              aria-hidden="true"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
