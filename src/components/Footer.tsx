interface FooterProps {
  onOpenReservations: (tab?: 'book' | 'saved') => void;
  onOpenOrders: (tab?: 'bag' | 'history') => void;
  savedReservationsCount: number;
  savedOrdersCount: number;
}

export function Footer({
  onOpenReservations,
  onOpenOrders,
  savedReservationsCount,
  savedOrdersCount,
}: FooterProps) {
  return (
    <footer className="bg-[#11100E] border-t border-[#C8A262]/15 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 hairline-b">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-semibold text-[#F4EFE6]"
            >
              The Royal Plate
            </a>
            <p className="mt-3 text-sm text-[#A89F91] max-w-sm leading-relaxed">
              Slow-cooked dum cuisine, white-oak tandoor plates, and regional palace hospitality.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs text-[#C8A262] tracking-wide mb-3">Visit Us</p>
            <p className="text-[#F4EFE6]">418 Mercer Gallery Row</p>
            <p className="text-[#A89F91]">Tue – Sun · 5:30 PM – 10:30 PM</p>
            <p className="text-[#A89F91] tabular-nums">(212) 555-0194</p>
            <p className="text-[#A89F91]">concierge@theroyalplate.example</p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="text-xs text-[#C8A262] tracking-wide mb-3">Explore</p>
            <div className="flex flex-col gap-2 text-[#D8D0C3]">
              <a href="#menu" className="hover:text-[#F4EFE6] transition-colors">
                Menu
              </a>
              <a href="#tasting" className="hover:text-[#F4EFE6] transition-colors">
                Tasting
              </a>
              <a href="#heritage" className="hover:text-[#F4EFE6] transition-colors">
                Heritage
              </a>
              <a
                href="#private-dining"
                className="hover:text-[#F4EFE6] transition-colors"
              >
                Private Dining
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="text-xs text-[#C8A262] tracking-wide mb-3">
              Guest Ledger
            </p>
            <div className="flex flex-col items-start gap-2 text-[#D8D0C3]">
              <button
                type="button"
                onClick={() => onOpenReservations('saved')}
                className="hover:text-[#F4EFE6] transition-colors cursor-pointer text-left tabular-nums"
              >
                Reservations ({savedReservationsCount})
              </button>
              <button
                type="button"
                onClick={() => onOpenOrders('history')}
                className="hover:text-[#F4EFE6] transition-colors cursor-pointer text-left tabular-nums"
              >
                Past Orders ({savedOrdersCount})
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A89F91]">
          <p>© {new Date().getFullYear()} The Royal Plate. All rights reserved.</p>
          <p>Smart evening attire appreciated · Complimentary valet after 6:00 PM</p>
        </div>
      </div>
    </footer>
  );
}
