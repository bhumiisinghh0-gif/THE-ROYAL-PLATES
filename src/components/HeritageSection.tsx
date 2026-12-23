import { DINING_ROOM_IMAGE, HERITAGE_PILLARS, PRESS_QUOTES } from '../data/menu';
import { SafeImage } from './SafeImage';

export function HeritageSection() {
  return (
    <section id="heritage" className="bg-[#11100E] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Asymmetric 2-Column Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 overflow-hidden bg-[#181613] hairline-box min-h-[340px]">
            <SafeImage
              src={DINING_ROOM_IMAGE}
              alt="Intimate walnut-paneled dining room at The Royal Plate with brass lattice screens and warm table lamps"
              fallbackTitle="The Main Dining Room"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm text-[#C8A262] tracking-wide mb-3">
              Our Kitchen Philosophy
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#F4EFE6] leading-tight">
              Three Traditions Behind Every Plate
            </h2>
            <p className="mt-5 text-base text-[#A89F91] leading-relaxed">
              Founded by Chef Devika Rao, The Royal Plate draws from family notebooks spanning Lucknow, Hyderabad, Jaipur, and the Malabar Coast—pairing patience with quiet hospitality.
            </p>

            <div className="mt-10 divide-y divide-[#C8A262]/15">
              {HERITAGE_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="font-display text-2xl font-medium text-[#F4EFE6]">
                    <span className="text-[#C8A262] mr-2.5 tabular-nums">
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A89F91] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attributable Proof Quotes directly adjacent to Kitchen Philosophy */}
        <div className="mt-16 pt-12 hairline-t grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {PRESS_QUOTES.map((entry) => (
            <figure key={entry.author}>
              <blockquote className="font-display text-2xl lg:text-[26px] italic leading-snug text-[#F4EFE6]">
                “{entry.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-[#A89F91]">
                <span className="font-medium text-[#F4EFE6]">{entry.author}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{entry.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
