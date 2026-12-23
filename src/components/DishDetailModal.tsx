import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { MenuItem, SpicePreference } from '../data/menu';
import { SafeImage } from './SafeImage';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    spice: SpicePreference,
    notes: string
  ) => void;
}

const SPICE_OPTIONS: SpicePreference[] = ['Mild', 'Medium', 'Traditional'];

export function DishDetailModal({
  dish,
  onClose,
  onAddToCart,
}: DishDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [spice, setSpice] = useState<SpicePreference>('Medium');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (dish) {
      setQuantity(1);
      setSpice(dish.spiceLevel);
      setNotes('');
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const isDrinkOrDessert =
    dish.category === 'Beverages' || dish.category === 'Desserts';
  const lineTotal = dish.price * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(dish, quantity, spice, notes.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#181613] hairline-box animate-fade-up"
      >
        {/* Header image when available */}
        <div className="relative">
          {dish.image && (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#201D19]">
              <SafeImage
                src={dish.image}
                alt={dish.name}
                fallbackTitle={dish.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <button
            type="button"
            aria-label="Close dish details"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-[#11100E]/90 text-[#F4EFE6] hover:text-[#C8A262] hairline-box transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A89F91]">
            <span>{dish.category}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.origin}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.dietary}</span>
            {dish.glutenFree && (
              <>
                <span aria-hidden="true">·</span>
                <span>Gluten-Free</span>
              </>
            )}
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h3
              id="dish-modal-title"
              className="font-display text-3xl sm:text-4xl font-medium text-[#F4EFE6] leading-tight"
            >
              {dish.name}
            </h3>
            <span className="text-xl font-medium text-[#C8A262] tabular-nums shrink-0">
              ${dish.price}
            </span>
          </div>

          <p className="mt-4 text-sm text-[#D8D0C3] leading-relaxed">
            {dish.description}
          </p>

          <div className="mt-5 pt-5 hairline-t space-y-2 text-xs">
            <p className="text-[#A89F91]">
              <span className="text-[#F4EFE6] font-medium">Key Ingredients: </span>
              {dish.ingredients}
            </p>
            {dish.pairing && (
              <p className="text-[#A89F91]">
                <span className="text-[#F4EFE6] font-medium">Suggested Pairing: </span>
                {dish.pairing}
              </p>
            )}
          </div>

          {/* Spice Preference */}
          {!isDrinkOrDessert && (
            <div className="mt-6 pt-5 hairline-t">
              <p className="text-xs font-medium text-[#F4EFE6] mb-3">
                Spice Preference
              </p>
              <div className="grid grid-cols-3 gap-2">
                {SPICE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSpice(option)}
                    className={`py-2.5 px-3 text-xs font-medium transition-colors cursor-pointer hairline-box ${
                      spice === option
                        ? 'bg-[#C8A262] text-[#11100E] border-[#C8A262]'
                        : 'bg-[#11100E] text-[#D8D0C3] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Special Kitchen Notes */}
          <div className="mt-5">
            <label
              htmlFor="dish-notes"
              className="block text-xs font-medium text-[#F4EFE6] mb-2"
            >
              Kitchen Notes (Optional)
            </label>
            <textarea
              id="dish-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Allergies, no cilantro, extra raita on the side..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262] resize-none"
            />
          </div>

          {/* Quantity & Primary CTA */}
          <div className="mt-7 pt-5 hairline-t flex items-center justify-between gap-4">
            <div className="inline-flex items-center bg-[#11100E] hairline-box">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-11 h-11 flex items-center justify-center text-[#F4EFE6] hover:text-[#C8A262] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-medium text-[#F4EFE6] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="w-11 h-11 flex items-center justify-center text-[#F4EFE6] hover:text-[#C8A262] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 py-3 px-6 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer tabular-nums"
            >
              Add to Order — ${lineTotal.toFixed(2)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
