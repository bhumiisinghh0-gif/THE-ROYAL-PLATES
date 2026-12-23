import { useEffect, useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { CartItem, SavedOrder } from '../data/menu';

interface OrderDrawerProps {
  isOpen: boolean;
  initialTab?: 'bag' | 'history';
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: SavedOrder) => void;
  orderHistory: SavedOrder[];
}

export function OrderDrawer({
  isOpen,
  initialTab = 'bag',
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  orderHistory,
}: OrderDrawerProps) {
  const [tab, setTab] = useState<'bag' | 'history'>(initialTab);
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card-on-pickup' | 'cod'>(
    'card-on-pickup'
  );
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setFormError('');
      setConfirmedOrder(null);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const deliveryFee =
    fulfillment === 'delivery' && subtotal > 0 && subtotal < 100 ? 8 : 0;
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * 0.085;
  const total = taxable + deliveryFee + tax;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === 'ROYAL10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try ROYAL10 for 10% off.');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 8) {
      setFormError('Please enter a complete street address for delivery.');
      return;
    }

    const order: SavedOrder = {
      id: `RP-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
      fulfillment,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: fulfillment === 'delivery' ? address.trim() : undefined,
      paymentMethod: fulfillment === 'pickup' ? 'card-on-pickup' : paymentMethod,
      items: cart.map((c) => ({
        name: c.item.name,
        quantity: c.quantity,
        spice: c.spice,
        price: c.item.price,
      })),
      subtotal,
      discount,
      deliveryFee,
      tax,
      total,
      status:
        fulfillment === 'pickup'
          ? 'Confirmed — Ready in ~30 min'
          : 'Confirmed — Preparing for courier',
    };

    onPlaceOrder(order);
    setConfirmedOrder(order);
    setPromoApplied(false);
    setPromoInput('');
    setFormError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order bag and checkout"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#181613] border-l border-[#C8A262]/20 flex flex-col animate-drawer-in"
      >
        {/* Header */}
        <div className="px-6 py-5 hairline-b flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setTab('bag');
                setConfirmedOrder(null);
              }}
              className={`text-sm font-medium pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'bag'
                  ? 'text-[#F4EFE6] border-[#C8A262]'
                  : 'text-[#A89F91] border-transparent hover:text-[#F4EFE6]'
              }`}
            >
              Your Order ({cart.reduce((s, c) => s + c.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => setTab('history')}
              className={`text-sm font-medium pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'history'
                  ? 'text-[#F4EFE6] border-[#C8A262]'
                  : 'text-[#A89F91] border-transparent hover:text-[#F4EFE6]'
              }`}
            >
              Past Orders ({orderHistory.length})
            </button>
          </div>
          <button
            type="button"
            aria-label="Close order drawer"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#A89F91] hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {tab === 'history' ? (
            orderHistory.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-display text-2xl text-[#F4EFE6]">
                  No past orders yet
                </p>
                <p className="mt-2 text-sm text-[#A89F91]">
                  Confirmed pickup and delivery orders appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orderHistory.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 bg-[#11100E] hairline-box space-y-3"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#C8A262] tabular-nums">
                        Order {order.id}
                      </span>
                      <span className="text-xs text-[#A89F91] tabular-nums">
                        {order.createdAt}
                      </span>
                    </div>
                    <p className="text-xs text-[#D8D0C3]">{order.status}</p>
                    <ul className="pt-2 hairline-t space-y-1 text-sm text-[#F4EFE6]">
                      {order.items.map((item, idx) => (
                        <li
                          key={`${order.id}-${idx}`}
                          className="flex justify-between gap-3"
                        >
                          <span className="truncate">
                            {item.quantity} × {item.name}
                          </span>
                          <span className="tabular-nums text-[#A89F91] shrink-0">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 hairline-t flex justify-between text-sm font-medium text-[#F4EFE6]">
                      <span>Total</span>
                      <span className="tabular-nums">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : confirmedOrder ? (
            <div className="py-6 space-y-6 animate-fade-up">
              <div className="w-12 h-12 bg-[#C8A262]/15 text-[#C8A262] flex items-center justify-center hairline-box">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[#C8A262] tracking-wide">
                  Order Confirmed
                </p>
                <h3 className="mt-1 font-display text-3xl text-[#F4EFE6]">
                  Thank you, {confirmedOrder.customerName}
                </h3>
                <p className="mt-2 text-sm text-[#A89F91]">
                  {confirmedOrder.status}. Reference{' '}
                  <span className="text-[#F4EFE6] font-medium tabular-nums">
                    {confirmedOrder.id}
                  </span>
                  .
                </p>
              </div>

              <div className="p-5 bg-[#11100E] hairline-box space-y-2 text-sm">
                <div className="flex justify-between text-[#A89F91]">
                  <span>Fulfillment</span>
                  <span className="text-[#F4EFE6] capitalize">
                    {confirmedOrder.fulfillment}
                  </span>
                </div>
                <div className="flex justify-between text-[#A89F91]">
                  <span>Payment</span>
                  <span className="text-[#F4EFE6]">
                    {confirmedOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : 'Pay at Pickup Counter'}
                  </span>
                </div>
                <div className="flex justify-between pt-3 mt-2 hairline-t text-[#F4EFE6] font-medium">
                  <span>Total Due</span>
                  <span className="tabular-nums">
                    ${confirmedOrder.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer"
              >
                Return to Menu
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-display text-3xl text-[#F4EFE6]">
                Your order is empty
              </p>
              <p className="mt-2 text-sm text-[#A89F91]">
                Explore the menu to add dishes for evening pickup or delivery.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-2.5 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6">
              {/* Fulfillment Switch */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#11100E] hairline-box">
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-[#C8A262] text-[#11100E]'
                      : 'text-[#D8D0C3] hover:text-[#F4EFE6]'
                  }`}
                >
                  Kitchen Pickup
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-[#C8A262] text-[#11100E]'
                      : 'text-[#D8D0C3] hover:text-[#F4EFE6]'
                  }`}
                >
                  Local Delivery
                </button>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#C8A262]/15">
                {cart.map((entry) => (
                  <li key={entry.key} className="py-4 flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xl text-[#F4EFE6] leading-snug">
                        {entry.item.name}
                      </p>
                      <p className="text-xs text-[#A89F91] mt-0.5">
                        {entry.item.category !== 'Beverages' &&
                        entry.item.category !== 'Desserts'
                          ? `${entry.spice} spice`
                          : entry.item.category}
                        {entry.notes ? ` · “${entry.notes}”` : ''}
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="inline-flex items-center bg-[#11100E] hairline-box">
                          <button
                            type="button"
                            aria-label={`Remove one ${entry.item.name}`}
                            onClick={() => onUpdateQty(entry.key, -1)}
                            className="w-8 h-8 flex items-center justify-center text-[#F4EFE6] hover:text-[#C8A262] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add one ${entry.item.name}`}
                            onClick={() => onUpdateQty(entry.key, 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#F4EFE6] hover:text-[#C8A262] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${entry.item.name}`}
                          onClick={() => onRemoveItem(entry.key)}
                          className="p-1.5 text-[#A89F91] hover:text-[#F4EFE6] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#F4EFE6] tabular-nums shrink-0 pt-1">
                      ${(entry.item.price * entry.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Promo Code */}
              <div className="pt-4 hairline-t">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (ROYAL10)"
                    aria-label="Promo code"
                    className="flex-1 px-3 py-2 text-xs bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 text-xs font-medium bg-[#11100E] text-[#F4EFE6] hairline-box hover:border-[#C8A262] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-1.5 text-xs text-[#C8A262]">
                    ROYAL10 applied — 10% courtesy discount.
                  </p>
                )}
                {promoError && (
                  <p className="mt-1.5 text-xs text-[#D97C6E]">{promoError}</p>
                )}
              </div>

              {/* Guest Details */}
              <div className="pt-4 hairline-t space-y-3">
                <p className="text-xs font-medium text-[#F4EFE6]">
                  Contact Details
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full name"
                  aria-label="Full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262]"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  aria-label="Phone number"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262]"
                />
                {fulfillment === 'delivery' && (
                  <>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street address & apartment"
                      aria-label="Delivery street address"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262]"
                    />
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card-on-pickup')}
                        className={`py-2 text-xs font-medium hairline-box cursor-pointer ${
                          paymentMethod === 'card-on-pickup'
                            ? 'bg-[#C8A262]/15 text-[#C8A262] border-[#C8A262]/60'
                            : 'bg-[#11100E] text-[#A89F91]'
                        }`}
                      >
                        Card on Delivery
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`py-2 text-xs font-medium hairline-box cursor-pointer ${
                          paymentMethod === 'cod'
                            ? 'bg-[#C8A262]/15 text-[#C8A262] border-[#C8A262]/60'
                            : 'bg-[#11100E] text-[#A89F91]'
                        }`}
                      >
                        Cash on Delivery
                      </button>
                    </div>
                  </>
                )}
                {formError && (
                  <p className="text-xs text-[#D97C6E]">{formError}</p>
                )}
              </div>

              {/* Breakdown */}
              <div className="pt-4 hairline-t space-y-2 text-sm">
                <div className="flex justify-between text-[#A89F91]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#C8A262]">
                    <span>Discount (10%)</span>
                    <span className="tabular-nums">-${discount.toFixed(2)}</span>
                  </div>
                )}
                {fulfillment === 'delivery' && (
                  <div className="flex justify-between text-[#A89F91]">
                    <span>
                      Courier Delivery {subtotal >= 100 ? '(Free over $100)' : ''}
                    </span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#A89F91]">
                  <span>Estimated Tax</span>
                  <span className="tabular-nums">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-3 hairline-t text-base font-medium text-[#F4EFE6]">
                  <span>Total</span>
                  <span className="tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Footer Submit */}
        {tab === 'bag' && !confirmedOrder && cart.length > 0 && (
          <div className="px-6 py-5 bg-[#11100E] hairline-t">
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 px-6 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer tabular-nums"
            >
              Confirm {fulfillment === 'pickup' ? 'Pickup' : 'Delivery'} Order — ${total.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
