import Image from "next/image";

import { HeroVideo } from "@/components/sections/hero-video";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="threshold"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-core-black"
    >
      <Image
        src="/images/club/hero-poster.webp"
        alt=""
        fill
        sizes="100vw"
        preload
        className="object-cover"
      />
      <HeroVideo />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(11,11,13,0.85) 0, rgba(11,11,13,0.7) 5rem, transparent 100%)",
        }}
      />

      <div className="hero-copy relative z-[var(--z-content)] w-full">
        <div className="container-cc">
          <div className="fade-up mb-5">
            <p className="t-eyebrow text-core-white">A HIGHER STANDARD OF FITNESS</p>
          </div>

          <h1 className="t-hero max-w-[20ch]">
            <span className="t-hero headline-solid block">BUILT FROM THE</span>
            <span className="t-hero headline-solid block">CORE</span>
          </h1>

          <div className="fade-up fade-up-delay-120 mt-6 max-w-[46ch]">
            <div aria-hidden="true" className="h-[3px] w-12 bg-core-red" />
            <p className="t-body mt-4 text-core-white">{site.positioning}</p>
          </div>

          <div className="fade-up fade-up-delay-240 mt-7">
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" href="/pre-register">
                {site.membershipCtaLabel}
              </Button>
              <Button
                variant="secondary"
                href="/#strength-floor"
                className="border-red-lift! bg-[rgba(181,43,50,0.10)]! text-core-white! hover:bg-[rgba(181,43,50,0.20)]!"
              >
                {site.heroSecondaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 md:block motion-reduce:hidden!"
      >
        <div className="relative h-12 w-px bg-hairline-strong">
          <span className="scroll-cue-dot absolute top-0 -left-[2.5px] h-[6px] w-[6px] rounded-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
