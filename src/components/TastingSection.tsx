import { useState } from 'react';
import { TASTING_MENUS } from '../data/menu';

interface TastingSectionProps {
  onReserveTasting: (experienceName: string) => void;
}

export function TastingSection({ onReserveTasting }: TastingSectionProps) {
  const [selectedId, setSelectedId] = useState(TASTING_MENUS[0].id);
  const [includePairing, setIncludePairing] = useState(false);

  const activeMenu =
    TASTING_MENUS.find((menu) => menu.id === selectedId) || TASTING_MENUS[0];
  const pricePerGuest =
    activeMenu.pricePerGuest + (includePairing ? activeMenu.pairingPrice : 0);

  return (
    <section id="tasting" className="bg-[#181613] py-20 lg:py-28 border-t border-b border-[#C8A262]/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Summary & Switcher */}
          <div className="lg:col-span-5">
            <p className="text-sm text-[#C8A262] tracking-wide mb-3">
              Chef’s Progression
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#F4EFE6] leading-tight">
              Seven-Course Evening Tasting
            </h2>
            <p className="mt-5 text-base text-[#A89F91] leading-relaxed">
              Served for the entire table nightly. Each course pairs regional palace techniques with seasonal produce and optional wine or single-estate tea pairings.
            </p>

            {/* Tasting Menu Switcher */}
            <div className="mt-8 flex flex-col gap-3">
              {TASTING_MENUS.map((menu) => {
                const active = menu.id === activeMenu.id;
                return (
                  <button
                    key={menu.id}
                    type="button"
                    onClick={() => setSelectedId(menu.id)}
                    className={`w-full text-left p-5 transition-colors cursor-pointer hairline-box ${
                      active
                        ? 'bg-[#201D19] border-[#C8A262]/70'
                        : 'bg-[#11100E]/60 hover:bg-[#201D19]/70'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-2xl font-medium text-[#F4EFE6]">
                        {menu.name}
                      </span>
                      <span className="text-base font-medium text-[#C8A262] tabular-nums shrink-0">
                        ${menu.pricePerGuest}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#A89F91]">
                      {menu.subtitle} · {menu.duration}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Beverage Pairing Option */}
            <div className="mt-6 pt-6 hairline-t flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#F4EFE6]">
                  Sommelier Wine & Tea Pairing
                </p>
                <p className="text-xs text-[#A89F91] mt-0.5 tabular-nums">
                  Five curated pours · +${activeMenu.pairingPrice} per guest
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={includePairing}
                onClick={() => setIncludePairing((prev) => !prev)}
                className={`px-4 py-2 text-xs font-medium hairline-box transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  includePairing
                    ? 'bg-[#C8A262] text-[#11100E] border-[#C8A262]'
                    : 'bg-[#11100E] text-[#D8D0C3] hover:text-[#F4EFE6]'
                }`}
              >
                {includePairing ? 'Included' : 'Add Pairing'}
              </button>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4 pb-6 hairline-b">
              <div>
                <p className="text-xs text-[#A89F91]">Estimated Per Guest</p>
                <p className="font-display text-4xl font-medium text-[#F4EFE6] tabular-nums mt-0.5">
                  ${pricePerGuest}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onReserveTasting(
                    `${activeMenu.name}${includePairing ? ' (with Beverage Pairing)' : ''}`
                  )
                }
                className="px-6 py-3 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Reserve This Tasting
              </button>
            </div>
          </div>

          {/* Right Course-by-Course Progression */}
          <div className="lg:col-span-7 bg-[#11100E] hairline-box p-6 sm:p-8 lg:p-10">
            <div className="pb-6 hairline-b">
              <h3 className="font-display text-3xl font-medium text-[#F4EFE6]">
                {activeMenu.name}
              </h3>
              <p className="mt-3 text-sm text-[#A89F91] leading-relaxed">
                {activeMenu.description}
              </p>
            </div>

            <ol className="divide-y divide-[#C8A262]/15">
              {activeMenu.courses.map((course) => (
                <li
                  key={course.courseNumber}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-3 flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#C8A262] tabular-nums">
                      {course.courseNumber}.
                    </span>
                    <span className="text-xs text-[#A89F91] tracking-wide">
                      {course.title}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <p className="font-display text-[22px] font-medium text-[#F4EFE6] leading-snug">
                      {course.dish}
                    </p>
                    <p className="mt-1 text-xs text-[#A89F91]">
                      <span>{course.origin}</span>
                      {includePairing && (
                        <>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#D8B577]">
                            Pairing: {course.pairing}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
