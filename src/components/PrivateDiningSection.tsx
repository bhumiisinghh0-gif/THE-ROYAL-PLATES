import { ArrowRight } from 'lucide-react';
import { PRIVATE_ROOMS } from '../data/menu';

interface PrivateDiningSectionProps {
  onInquireRoom: (roomName: string) => void;
}

export function PrivateDiningSection({ onInquireRoom }: PrivateDiningSectionProps) {
  return (
    <section
      id="private-dining"
      className="bg-[#181613] py-20 lg:py-28 border-t border-[#C8A262]/15"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl pb-12 hairline-b">
          <p className="text-sm text-[#C8A262] tracking-wide mb-3">
            Gatherings & Celebrations
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#F4EFE6] leading-tight">
            Private Dining Rooms
          </h2>
          <p className="mt-4 text-base text-[#A89F91] leading-relaxed">
            Reserve a dedicated salon for milestone dinners, family banquets, or executive evenings with bespoke tasting menus and sommelier curation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PRIVATE_ROOMS.map((room) => (
            <article
              key={room.id}
              className="flex flex-col bg-[#11100E] hairline-box p-7 lg:p-8"
            >
              <div className="flex items-center gap-2 text-xs text-[#A89F91] tabular-nums">
                <span>{room.capacity}</span>
                <span aria-hidden="true">·</span>
                <span>{room.minimumSpend}</span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-medium text-[#F4EFE6]">
                {room.name}
              </h3>

              <p className="mt-1 text-sm text-[#C8A262]">{room.setting}</p>

              <p className="mt-4 text-sm text-[#A89F91] leading-relaxed flex-1">
                {room.description}
              </p>

              <ul className="mt-6 pt-5 hairline-t space-y-2 text-sm text-[#D8D0C3]">
                {room.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="text-[#C8A262] text-xs" aria-hidden="true">
                      —
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onInquireRoom(`Private Dining: ${room.name}`)}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#181613] text-[#F4EFE6] hairline-box hover:bg-[#C8A262] hover:text-[#11100E] hover:border-[#C8A262] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Inquire for Room</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
