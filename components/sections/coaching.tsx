import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { OutlineIcon } from "@/components/ui/outline-icon";
import { coaches, placeholderCoaches, type Coach } from "@/content/coaches";

function CoachCard({ coach, delay }: { coach: Coach; delay: number }) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className="group w-[76%] flex-none snap-start overflow-hidden rounded-cc-md border border-hairline-strong bg-surface-1 sm:w-auto"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
        {coach.portrait ? (
          <Image
            src={coach.portrait}
            alt={`${coach.name}, ${coach.role} at Core Club`}
            fill
            sizes="(max-width: 639px) 76vw, (max-width: 1023px) 50vw, 300px"
            className="object-cover object-top transition-transform duration-[var(--cc-dur-slow)] ease-[var(--ease-cc)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-end justify-center bg-[radial-gradient(circle_at_50%_30%,rgba(185,190,198,0.16),transparent_62%)]"
          >
            <svg viewBox="0 0 200 220" className="w-[78%] text-graphite" fill="currentColor">
              <circle cx="100" cy="72" r="40" />
              <path d="M12 220c0-56 38-90 88-90s88 34 88 90Z" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="t-eyebrow text-[11px]! leading-snug! tracking-[0.14em]! text-gold-lift">{coach.role}</p>
        <h3 className="t-h3 mt-2.5 text-[clamp(20px,1.8vw,23px)]! text-core-white">{coach.name}</h3>
        <p className="t-small mt-3 flex items-start gap-2.5 text-titanium">
          <OutlineIcon name="check" className="mt-[3px] size-4 shrink-0 text-gold" />
          {coach.credential}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {coach.specialities.map((speciality, index) => (
            <li
              key={`${speciality}-${index}`}
              className="t-caption rounded-full border border-hairline-strong px-3 py-1 text-titanium"
            >
              {speciality}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function Coaching() {
  // Placeholders are for local work and Vercel previews. The live site skips them.
  const isLiveSite = process.env.VERCEL_ENV === "production";
  const profiles = coaches.length > 0 ? coaches : isLiveSite ? [] : placeholderCoaches;

  return (
    <section
      id="coaching"
      aria-labelledby="coaching-heading"
      className="section-cc scroll-mt-16 border-t border-hairline-strong bg-core-black lg:scroll-mt-[76px]"
    >
      <div className="container-cc">
        <Reveal>
          <p className="t-eyebrow text-red-lift">COACHING</p>
          <h2 id="coaching-heading" className="t-h2 headline-solid mt-5 max-w-[18ch]">
            Coaching with purpose.
          </h2>
          <p className="t-body mt-5 max-w-[52ch] text-titanium">
            Work with Core Club&apos;s coaching staff when you want more structure,
            consistency and direction in your training.
          </p>
          <Button
            variant="secondary"
            href="/#the-club"
            className="mt-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            ASK ABOUT COACHING
          </Button>
        </Reveal>

        {profiles.length > 0 && (
          <ul className="scrollbar-hide mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4">
            {profiles.map((coach, index) => (
              <CoachCard key={coach.slug} coach={coach} delay={(index % 4) * 0.06} />
            ))}
          </ul>
        )}

        <Reveal className="mt-10 rounded-[16px] border border-hairline-strong bg-surface-1 p-6 sm:mt-12 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-[56ch]">
            <h3 className="t-h3 text-core-white">In-house Physiotherapy</h3>
            <p className="t-body mt-4 text-titanium">
              Need advice around an injury or training-related concern? In-house
              physiotherapy consultations are available at Core Club. Speak to
              the team to arrange a consultation.
            </p>
          </div>
          <Button
            variant="ghost"
            href="/#the-club"
            className="mt-8 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:mt-0"
          >
            ASK ABOUT PHYSIOTHERAPY
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
