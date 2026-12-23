import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/menu';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenReservation: (presetExperience?: string) => void;
}

const SERVICE_INFO = [
  {
    label: 'Evening Service',
    value: 'Tue – Sun · 5:30 PM – 10:30 PM',
  },
  {
    label: 'Dining Room',
    value: '418 Mercer Gallery Row, Downtown',
  },
  {
    label: 'Chef’s Tasting',
    value: 'Seven Courses · $145 per guest',
  },
  {
    label: 'Private Salons',
    value: 'Up to 28 guests by reservation',
  },
];

export function HeroSection({ onOpenReservation }: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-[#11100E]">
      {/* Full-bleed atmospheric hero canvas */}
      <div className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end overflow-hidden">
        <SafeImage
          src={HERO_IMAGE}
          alt="Candlelit dining table at The Royal Plate featuring saffron lamb plated on dark stoneware with brass cutlery"
          fallbackTitle="The Royal Plate"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured contrast scrim ensuring >= 4.5:1 legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/55 to-[#11100E]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#11100E]/85 via-[#11100E]/40 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-36 pb-16 lg:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm text-[#C8A262] tracking-wide mb-4">
              Awadhi, Mughlai & Coastal Palace Kitchens
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] font-medium text-[#F4EFE6] tracking-tight">
              Royal Heritage, Slow-Cooked for Tonight.
            </h1>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[#E3DCD0] max-w-xl">
              Dough-sealed saffron biryanis, white-oak tandoor plates, and archival recipes served in an intimate candlelit room.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore the Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenReservation()}
                className="inline-flex items-center py-2 text-sm font-medium text-[#F4EFE6] border-b border-[#C8A262]/60 hover:border-[#C8A262] hover:text-[#C8A262] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Book a Table
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column information strip below hero */}
      <div className="bg-[#181613] border-t border-b border-[#C8A262]/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICE_INFO.map((entry, idx) => (
            <div
              key={entry.label}
              className={idx > 0 ? 'lg:border-l lg:border-[#C8A262]/15 lg:pl-8' : ''}
            >
              <p className="text-xs text-[#A89F91] tracking-wide mb-1">
                {entry.label}
              </p>
              <p className="text-sm font-medium text-[#F4EFE6] tabular-nums">
                {entry.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
