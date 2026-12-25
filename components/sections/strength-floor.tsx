import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Facilities } from "@/components/sections/facilities";
import { zones } from "@/content/zones";

export function StrengthFloor() {
  return (
    <section id="strength-floor" className="section-cc scroll-mt-8 bg-core-black lg:scroll-mt-0">
      <div className="container-cc">
        <Reveal>
          <p className="t-eyebrow text-red-lift">CLUB ZONES</p>
        </Reveal>

        <div
          role="region"
          aria-label="Club zones"
          tabIndex={0}
          className="scrollbar-hide mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4"
        >
          {zones.map((zone, index) => (
            <Reveal
              as="article"
              key={zone.slug}
              tabIndex={0}
              delay={(index % 3) * 0.06}
              className="relative aspect-[3/4] w-[82%] flex-none snap-start overflow-hidden rounded-[16px] border border-hairline-strong bg-surface-2 sm:w-auto lg:aspect-[3/5]"
            >
              {zone.image ? (
                <Image
                  src={zone.image}
                  alt={zone.imageAlt}
                  fill
                  sizes="(max-width: 639px) 78vw, (max-width: 1023px) 50vw, 480px"
                  className="object-cover"
                  style={{ objectPosition: zone.imagePosition }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, rgba(185,190,198,0.04) 0px, rgba(185,190,198,0.04) 1px, transparent 1px, transparent 12px)",
                  }}
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to top, #0B0B0D 8%, rgba(11, 11, 13, 0.78) 26%, transparent 58%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="t-h3 zone-title text-core-white">{zone.name}</h3>
                <p className="t-small mt-2 text-titanium">
                  {zone.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Facilities />
      </div>
    </section>
  );
}
