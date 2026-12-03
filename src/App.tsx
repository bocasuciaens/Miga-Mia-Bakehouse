import { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { BenefitsSection } from './components/BenefitsSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowToOrderSection } from './components/HowToOrderSection';
import { MenuSection, type MenuFilterType } from './components/MenuSection';
import { PaymentSuccessModal } from './components/PaymentSuccessModal';
import { WholesaleSection } from './components/WholesaleSection';
import {
  CART_STORAGE_KEY,
  PENDING_ORDER_STORAGE_KEY,
} from './config/store';
import type { CartItem, PendingOrder, Product } from './data/products';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [menuFilter, setMenuFilter] = useState<MenuFilterType>('todos');
  const [confirmedOrder, setConfirmedOrder] = useState<PendingOrder | null>(
    null
  );
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentStatusNotice, setPaymentStatusNotice] = useState<string | null>(
    null
  );

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status =
      params.get('payment_status') ||
      params.get('collection_status') ||
      params.get('status') ||
      '';

    if (status === 'approved') {
      try {
        const rawOrder = localStorage.getItem(PENDING_ORDER_STORAGE_KEY);
        if (rawOrder) {
          const parsedOrder = JSON.parse(rawOrder) as PendingOrder;
          setConfirmedOrder({
            ...parsedOrder,
            confirmedAt: parsedOrder.confirmedAt || new Date().toISOString(),
          });
        }
        localStorage.removeItem(PENDING_ORDER_STORAGE_KEY);
      } catch {
        // Ignore parse errors
      }
      setCartItems([]);
      localStorage.removeItem(CART_STORAGE_KEY);
      setShowSuccessModal(true);
      window.history.replaceState({}, '', window.location.pathname);
    } else if (status === 'failure') {
      setPaymentStatusNotice(
        'El pago no fue completado en Mercado Pago. Tu carrito sigue guardado para que puedas intentarlo de nuevo.'
      );
      window.history.replaceState({}, '', window.location.pathname);
    } else if (status === 'pending') {
      setPaymentStatusNotice(
        'Tu pago está en proceso de acreditación en Mercado Pago. Cuando se apruebe te confirmaremos tu horneado.'
      );
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const handleSelectCategoryAndScroll = (filter: MenuFilterType) => {
    setMenuFilter(filter);
    const menuElement = document.querySelector('#menu');
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddCustomItem = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === newItem.key);
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(item.quantity + newItem.quantity, 50) }
            : item
        );
      }
      return [...prev, newItem];
    });
  };

  const handleAddToCart = (product: Product, variantId: string) => {
    const selectedVariant =
      product.variants.find((v) => v.id === variantId) || product.variants[0];
    const key = `${product.id}:${selectedVariant.id}`;

    handleAddCustomItem({
      key,
      productId: product.id,
      variantId: selectedVariant.id,
      variantLabel: selectedVariant.label,
      name: product.name,
      unitPrice: selectedVariant.price,
      quantity: 1,
      image: selectedVariant.image || product.image,
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#143632]">
      <Header
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {paymentStatusNotice && (
        <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" />
              <span>{paymentStatusNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setPaymentStatusNotice(null)}
              aria-label="Cerrar aviso"
              className="rounded-lg p-1 hover:bg-amber-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main>
        <Hero onSelectCategoryAndScroll={handleSelectCategoryAndScroll} />
        <MenuSection
          activeFilter={menuFilter}
          onChangeFilter={setMenuFilter}
          onAddToCart={handleAddToCart}
          onAddCustomItem={handleAddCustomItem}
        />
        <BenefitsSection />
        <HowToOrderSection />
        <WholesaleSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {showSuccessModal && (
        <PaymentSuccessModal
          order={confirmedOrder}
          onClose={() => setShowSuccessModal(false)}
        />
      )}
    </div>
  );
}
