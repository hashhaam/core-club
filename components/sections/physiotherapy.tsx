import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { OutlineIcon } from "@/components/ui/outline-icon";

const points = [
  { label: "Injury concerns", icon: "medical" },
  { label: "Training-related pain", icon: "activity" },
  { label: "Consultations at the club", icon: "users" },
] as const;

export function Physiotherapy() {
  return (
    <section
      id="physiotherapy"
      aria-labelledby="physiotherapy-heading"
      className="section-cc scroll-mt-16 border-t border-hairline-strong bg-core-black lg:scroll-mt-[76px]"
    >
      <div className="container-cc">
        <Reveal className="relative overflow-hidden rounded-cc-lg border border-hairline-strong bg-surface-1 lg:flex lg:min-h-[540px] lg:items-center">
          <div className="relative aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[68%]">
            {/* Free Unsplash photo by Yury Kirillov. Swap in a real club photo when there is one. */}
            <Image
              src="/images/club/physiotherapy.webp"
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 1080px"
              className="object-cover object-[22%_50%] lg:object-[30%_50%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-surface-1)_0%,rgba(19,20,24,0.25)_45%,rgba(19,20,24,0.1)_100%)] lg:bg-[linear-gradient(to_right,var(--color-surface-1)_0%,rgba(19,20,24,0.55)_34%,rgba(19,20,24,0.15)_100%)]"
            />
            <p className="t-caption absolute top-3 right-3 rounded-full bg-core-black/70 px-2.5 py-1 text-[11px]! leading-none! text-titanium">
              Representative image
            </p>
          </div>

          <div className="relative px-6 pt-2 pb-8 sm:px-8 sm:pb-10 lg:w-[52%] lg:p-12 xl:p-14">
            <p className="t-eyebrow text-red-lift">PHYSIOTHERAPY</p>
            <h2 id="physiotherapy-heading" className="t-h2 headline-solid mt-5 max-w-[11.5ch]">
              Pain is not part of the plan.
            </h2>
            <p className="t-body mt-5 max-w-[40ch] text-core-white">
              Our in-house physiotherapist can look at what is holding you back. Ask at
              reception to arrange a consultation.
            </p>
            <ul className="mt-8 space-y-4">
              {points.map((point) => (
                <li key={point.label} className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-cc-sm border border-core-red/50 bg-[rgba(60,20,24,0.92)]">
                    <OutlineIcon name={point.icon} className="size-6 text-red-lift" />
                  </span>
                  <span className="font-semibold text-core-white">{point.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
