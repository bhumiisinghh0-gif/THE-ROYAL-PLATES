import { useEffect, useState } from 'react';
import {
  CartItem,
  MenuItem,
  Reservation,
  SavedOrder,
  SpicePreference,
} from './data/menu';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { TastingSection } from './components/TastingSection';
import { HeritageSection } from './components/HeritageSection';
import { PrivateDiningSection } from './components/PrivateDiningSection';
import { DishDetailModal } from './components/DishDetailModal';
import { OrderDrawer } from './components/OrderDrawer';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';

const STORAGE_CART = 'royal_plate_cart_v1';
const STORAGE_ORDERS = 'royal_plate_orders_v1';
const STORAGE_RESERVATIONS = 'royal_plate_reservations_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_CART, [])
  );
  const [orderHistory, setOrderHistory] = useState<SavedOrder[]>(() =>
    readStorage<SavedOrder[]>(STORAGE_ORDERS, [])
  );
  const [reservations, setReservations] = useState<Reservation[]>(() =>
    readStorage<Reservation[]>(STORAGE_RESERVATIONS, [])
  );

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [orderDrawerTab, setOrderDrawerTab] = useState<'bag' | 'history'>('bag');

  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationTab, setReservationTab] = useState<'book' | 'saved'>('book');
  const [reservationPreset, setReservationPreset] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orderHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [orderHistory]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_RESERVATIONS,
        JSON.stringify(reservations)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    spice: SpicePreference,
    notes: string
  ) => {
    const key = `${item.id}::${spice}::${notes}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) =>
          c.key === key ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [...prev, { key, item, quantity, spice, notes }];
    });
  };

  const handleQuickAdd = (item: MenuItem) => {
    handleAddToCart(item, 1, item.spiceLevel, '');
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
  };

  const handlePlaceOrder = (order: SavedOrder) => {
    setOrderHistory((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleOpenReservation = (
    presetExperience?: string,
    tab: 'book' | 'saved' = 'book'
  ) => {
    setReservationPreset(presetExperience);
    setReservationTab(tab);
    setReservationOpen(true);
  };

  const handleOpenOrders = (tab: 'bag' | 'history' = 'bag') => {
    setOrderDrawerTab(tab);
    setOrderDrawerOpen(true);
  };

  const handleSaveReservation = (reservation: Reservation) => {
    setReservations((prev) => [reservation, ...prev]);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#11100E] text-[#F4EFE6]">
      <Navbar onOpenReservation={(preset) => handleOpenReservation(preset, 'book')} />

      <main>
        <HeroSection
          onOpenReservation={(preset) => handleOpenReservation(preset, 'book')}
        />

        <MenuSection
          onQuickAdd={handleQuickAdd}
          onSelectDish={setSelectedDish}
          cartCount={cartCount}
          cartSubtotal={cartSubtotal}
          onOpenCart={() => handleOpenOrders('bag')}
        />

        <TastingSection
          onReserveTasting={(exp) => handleOpenReservation(exp, 'book')}
        />

        <HeritageSection />

        <PrivateDiningSection
          onInquireRoom={(room) => handleOpenReservation(room, 'book')}
        />
      </main>

      <Footer
        onOpenReservations={(tab) => handleOpenReservation(undefined, tab || 'saved')}
        onOpenOrders={(tab) => handleOpenOrders(tab || 'history')}
        savedReservationsCount={reservations.length}
        savedOrdersCount={orderHistory.length}
      />

      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCart}
      />

      <OrderDrawer
        isOpen={orderDrawerOpen}
        initialTab={orderDrawerTab}
        onClose={() => setOrderDrawerOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        orderHistory={orderHistory}
      />

      <ReservationModal
        isOpen={reservationOpen}
        initialExperience={reservationPreset}
        initialTab={reservationTab}
        onClose={() => setReservationOpen(false)}
        reservations={reservations}
        onSaveReservation={handleSaveReservation}
        onCancelReservation={handleCancelReservation}
      />
    </div>
  );
}
