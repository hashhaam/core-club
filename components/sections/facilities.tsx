import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { OutlineIcon } from "@/components/ui/outline-icon";
import { amenities, type FacilityTile } from "@/content/amenities";

const tileSize: Record<FacilityTile["size"], string> = {
  feature: "col-span-2 aspect-[4/3] sm:aspect-[16/10] lg:row-span-2 lg:aspect-auto",
  wide: "col-span-2 aspect-[16/10] lg:aspect-auto",
  standard: "aspect-[4/5] sm:aspect-square lg:aspect-auto",
};

const imageSizes: Record<FacilityTile["size"], string> = {
  feature: "(max-width: 1023px) 100vw, 600px",
  wide: "(max-width: 1023px) 100vw, 600px",
  standard: "(max-width: 1023px) 50vw, 300px",
};

function Tile({ tile, delay }: { tile: FacilityTile; delay: number }) {
  const large = tile.size !== "standard";

  return (
    <Reveal
      as="li"
      delay={delay}
      className={`group relative min-w-0 overflow-hidden rounded-[16px] border border-hairline-strong bg-surface-2 ${tileSize[tile.size]}`}
    >
      <Image
        src={tile.image}
        alt={tile.imageAlt}
        fill
        sizes={imageSizes[tile.size]}
        className="object-cover transition-transform duration-[var(--cc-dur-slow)] ease-[var(--ease-cc)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        style={{ objectPosition: tile.imagePosition }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: large
            ? "linear-gradient(to top, #0B0B0D 0%, rgba(11, 11, 13, 0.78) 24%, transparent 56%)"
            : "linear-gradient(to top, #0B0B0D 0%, rgba(11, 11, 13, 0.82) 30%, transparent 64%)",
        }}
      />
      {tile.representative && (
        <p className="t-caption absolute top-3 right-3 rounded-full bg-core-black/70 px-2.5 py-1 text-[11px]! leading-none! text-titanium">
          Representative image
        </p>
      )}
      {/* On phones, small-tile titles can wrap above the tile gradient, so the copy carries its own scrim. */}
      <div
        className={`absolute inset-x-0 bottom-0 ${
          large
            ? "p-5 sm:p-6"
            : "p-4 max-sm:bg-[linear-gradient(to_bottom,transparent,rgba(11,11,13,0.62)_2.5rem)] max-sm:pt-10 sm:p-5"
        }`}
      >
        <h3 className={`t-h3 text-core-white ${large ? "zone-title" : "text-[clamp(18px,1.7vw,21px)]!"}`}>
          {tile.name}
        </h3>
        <p className={`mt-1.5 text-titanium ${large ? "t-small" : "t-caption sm:text-[13px]!"}`}>
          {tile.description}
        </p>
      </div>
    </Reveal>
  );
}

export function Facilities() {
  if (!amenities.verified) return null;

  const { tiles, classes, services } = amenities;

  return (
    <section id="facilities" aria-labelledby="facilities-heading" className="relative mt-20 scroll-mt-24 border-t border-hairline-strong pt-16 lg:mt-24 lg:pt-20">
      <span aria-hidden="true" className="absolute -top-px left-0 h-[3px] w-12 bg-core-red" />
      <Reveal>
        <p className="t-eyebrow text-titanium">FACILITIES & AMENITIES</p>
        <h2 id="facilities-heading" className="t-h2 mt-5 max-w-[22ch] text-core-white">
          More than a training floor.
        </h2>
      </Reveal>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:auto-rows-[290px] lg:grid-cols-4">
        {tiles.map((tile, index) => (
          <Tile key={tile.slug} tile={tile} delay={(index % 4) * 0.06} />
        ))}
        <Reveal
          as="li"
          delay={0.18}
          className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[16px] border border-core-red/50 bg-[linear-gradient(150deg,rgba(181,43,50,0.34),rgba(181,43,50,0.06)_70%)] p-4 sm:p-5"
        >
          <h3 className="t-eyebrow text-titanium">CLASSES</h3>
          <ul className="mt-4 space-y-1">
            {classes.names.map((name) => (
              <li key={name} className="t-h3 text-[clamp(22px,2.5vw,32px)]! text-core-white">
                {name}
              </li>
            ))}
          </ul>
          <p className="t-caption mt-4 text-titanium sm:text-[13px]!">{classes.note}</p>
        </Reveal>
      </ul>

      <Reveal className="mt-10 lg:mt-12">
        <h3 className="t-eyebrow text-titanium">ALSO AT THE CLUB</h3>
        <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-hairline-strong bg-hairline-strong lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.name} className="flex min-w-0 flex-col gap-3 bg-core-black p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5 lg:py-6">
              <OutlineIcon name={service.icon} className="size-6 shrink-0 text-gold" />
              <span className="t-small font-semibold! leading-snug! text-core-white">{service.name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
