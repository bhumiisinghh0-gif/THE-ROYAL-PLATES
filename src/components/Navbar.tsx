import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: (presetExperience?: string) => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Tasting', href: '#tasting' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Private Dining', href: '#private-dining' },
];

export function Navbar({ onOpenReservation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#11100E]/95 backdrop-blur-md border-b border-[#C8A262]/15'
          : 'bg-gradient-to-b from-[#11100E]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl md:text-[26px] font-semibold tracking-wide text-[#F4EFE6] hover:text-[#C8A262] transition-colors whitespace-nowrap shrink-0"
        >
          The Royal Plate
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#D8D0C3]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F4EFE6] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C8A262] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenReservation()}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Reserve Table
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4EFE6] hover:text-[#C8A262] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#11100E] border-t border-[#C8A262]/15 px-6 py-6">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#F4EFE6] hover:text-[#C8A262] border-b border-[#C8A262]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="mt-5 w-full py-3 px-5 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer"
            >
              Reserve Table
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
