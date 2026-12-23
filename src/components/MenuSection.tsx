import { useMemo, useState } from 'react';
import { Check, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/menu';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  onQuickAdd: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

export function MenuSection({
  onQuickAdd,
  onSelectDish,
  cartCount,
  cartSubtotal,
  onOpenCart,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured && item.image),
    []
  );

  const filteredLedgerItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (
        vegetarianOnly &&
        item.dietary !== 'Vegetarian' &&
        item.dietary !== 'Vegan'
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.origin} ${item.description} ${item.ingredients}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [activeCategory, vegetarianOnly, searchQuery]);

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  return (
    <section id="menu" className="bg-[#11100E] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 hairline-b">
          <div className="max-w-2xl">
            <p className="text-sm text-[#C8A262] tracking-wide mb-3">
              From the Kitchen
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#F4EFE6] leading-tight">
              Signature Dishes & Seasonal Menu
            </h2>
            <p className="mt-4 text-base text-[#A89F91] leading-relaxed">
              Prepared fresh for evening dining, pickup, or local courier delivery. Click any dish to choose spice level or add kitchen notes.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="self-start lg:self-auto inline-flex items-center gap-3 px-5 py-3 text-sm font-medium bg-[#181613] hover:bg-[#201D19] text-[#F4EFE6] hairline-box transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#C8A262]" />
            <span>View Order</span>
            <span className="text-[#A89F91]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-[#C8A262]">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
            {cartSubtotal > 0 && (
              <>
                <span className="text-[#A89F91]" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">${cartSubtotal.toFixed(0)}</span>
              </>
            )}
          </button>
        </div>

        {/* Featured 4-Card Photography Showcase */}
        <div className="mt-14">
          <div className="flex items-baseline justify-between mb-6">
            <h3 className="font-display text-2xl font-medium text-[#F4EFE6]">
              House Signatures
            </h3>
            <span className="text-xs text-[#A89F91]">
              Served nightly from 5:30 PM
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {featuredItems.map((item) => {
              const isAdded = recentlyAddedId === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectDish(item)}
                  className="group flex flex-col bg-[#181613] hairline-box cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#201D19]">
                    <SafeImage
                      src={item.image || ''}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-center gap-2 text-xs text-[#A89F91]">
                      <span>{item.origin}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dietary}</span>
                    </div>

                    <h4 className="mt-2 font-display text-[22px] leading-snug font-medium text-[#F4EFE6] group-hover:text-[#C8A262] transition-colors">
                      {item.name}
                    </h4>

                    <p className="mt-2 text-sm text-[#A89F91] leading-relaxed line-clamp-2 flex-1">
                      {item.description}
                    </p>

                    <div className="mt-5 pt-4 hairline-t flex items-center justify-between gap-3">
                      <span className="text-base font-medium text-[#F4EFE6] tabular-nums">
                        ${item.price}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(item, e)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-[#C8A262] text-[#11100E]'
                            : 'bg-[#201D19] text-[#F4EFE6] hover:bg-[#C8A262] hover:text-[#11100E]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive Menu Toolbar (Filters + Search) */}
        <div className="mt-20 pt-12 hairline-t">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex flex-wrap items-center gap-2"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#C8A262] text-[#11100E]'
                        : 'bg-[#181613] text-[#D8D0C3] hover:text-[#F4EFE6] hover:bg-[#201D19]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search & Vegetarian Toggle */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes or spices..."
                  aria-label="Search menu dishes or ingredients"
                  className="w-full sm:w-64 pl-10 pr-9 py-2.5 text-sm bg-[#181613] text-[#F4EFE6] placeholder:text-[#8A8174] hairline-box focus:outline-none focus:border-[#C8A262]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A89F91] hover:text-[#F4EFE6] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                aria-pressed={vegetarianOnly}
                onClick={() => setVegetarianOnly((prev) => !prev)}
                className={`px-4 py-2.5 text-sm font-medium hairline-box transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  vegetarianOnly
                    ? 'bg-[#C8A262]/15 text-[#C8A262] border-[#C8A262]/60'
                    : 'bg-[#181613] text-[#D8D0C3] hover:text-[#F4EFE6]'
                }`}
              >
                {vegetarianOnly ? 'Vegetarian Only: On' : 'Vegetarian Only'}
              </button>
            </div>
          </div>

          {/* Complete Editorial Menu Ledger */}
          {filteredLedgerItems.length === 0 ? (
            <div className="py-16 text-center hairline-b">
              <p className="font-display text-2xl text-[#F4EFE6]">
                No dishes match your filter
              </p>
              <p className="mt-2 text-sm text-[#A89F91]">
                Try clearing your search or switching menu categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setVegetarianOnly(false);
                  setSearchQuery('');
                }}
                className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#181613] text-[#F4EFE6] hairline-box hover:border-[#C8A262] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
              {filteredLedgerItems.map((item) => {
                const isAdded = recentlyAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => onSelectDish(item)}
                    className="group py-6 hairline-b flex items-start justify-between gap-6 cursor-pointer hover:bg-[#181613]/40 px-2 -mx-2 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#A89F91]">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.origin}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.dietary}</span>
                        {item.glutenFree && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Gluten-Free</span>
                          </>
                        )}
                      </div>
                      <h4 className="mt-1.5 font-display text-2xl font-medium text-[#F4EFE6] group-hover:text-[#C8A262] transition-colors">
                        {item.name}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#A89F91] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-3 shrink-0 pt-1">
                      <span className="text-base font-medium text-[#F4EFE6] tabular-nums">
                        ${item.price}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(item, e)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-[#C8A262] text-[#11100E]'
                            : 'bg-[#181613] text-[#F4EFE6] hairline-box hover:bg-[#C8A262] hover:text-[#11100E] hover:border-[#C8A262]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
