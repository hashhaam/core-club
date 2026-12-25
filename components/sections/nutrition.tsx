import Image from "next/image";

import { SocialIcon } from "@/components/layout/social-icon";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { OutlineIcon } from "@/components/ui/outline-icon";
import { dietitian } from "@/content/dietitian";
import { location } from "@/content/location";

const bookingHref = `https://wa.me/${location.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  `Hello Core Club, I would like to book a consultation with ${dietitian.name}.`,
)}`;

export function Nutrition() {
  if (!dietitian.verified) return null;

  return (
    <section
      id="nutrition"
      aria-labelledby="nutrition-heading"
      className="section-cc scroll-mt-16 border-t border-hairline-strong bg-surface-1 lg:scroll-mt-[76px]"
    >
      <div className="container-cc grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[460px] lg:mx-0 lg:max-w-none">
          <figure className="relative aspect-[4/5] overflow-hidden rounded-cc-lg border border-hairline-strong bg-surface-2 lg:aspect-auto lg:h-full">
            <Image
              src={dietitian.portrait}
              alt={`${dietitian.name}, dietitian at Core Club`}
              fill
              sizes="(max-width: 1023px) 460px, 700px"
              className="object-cover object-top"
            />
            {/* The fade belongs to the caption, so it always starts just above the name. */}
            <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_bottom,transparent,rgba(11,11,13,0.78)_var(--fade),#0b0b0d_94%)] px-6 pt-20 pb-6 [--fade:4.5rem] max-[359px]:px-4 max-[359px]:pt-12 max-[359px]:pb-4 max-[359px]:[--fade:2.5rem] sm:px-7 sm:pb-7">
              <p className="t-h3 text-core-white">{dietitian.name}</p>
              <p className="t-small mt-1.5 text-gold-lift">{dietitian.role}</p>
              <ul className="mt-4 space-y-2 border-t border-hairline-strong pt-4">
                {dietitian.credentials.map((credential) => (
                  <li key={credential} className="t-small flex items-start gap-2.5 text-core-white">
                    <OutlineIcon name="check" className="mt-[3px] size-4 shrink-0 text-gold" />
                    {credential}
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <p className="t-eyebrow text-gold-lift">NUTRITION</p>
            <h2 id="nutrition-heading" className="t-h2 headline-solid mt-6 max-w-[18ch]">
              A great physique starts with your plate.
            </h2>
            <p className="t-body mt-5 max-w-[52ch] text-titanium">
              Sit down with our in-house dietitian and leave with a diet plan made for
              your body and your goal.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className="mt-9 grid gap-x-8 gap-y-7 border-t border-hairline-strong pt-8 sm:grid-cols-2">
              {dietitian.services.map((service) => (
                <li key={service.name} className="flex min-w-0 items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-cc-sm border border-gold/35 bg-gold/10">
                    <OutlineIcon name={service.icon} className="size-6 text-gold" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold leading-snug text-core-white">{service.name}</h3>
                    <p className="t-small mt-1 text-titanium">{service.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="mt-9 rounded-cc-md border border-hairline-strong bg-core-black p-6">
            <h3 className="t-eyebrow text-titanium">CONSULTATION HOURS</h3>
            <dl className="mt-4 space-y-2.5">
              {dietitian.availability.map((slot) => (
                <div key={slot.days} className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <dt className="t-body flex flex-wrap items-center gap-x-3 gap-y-1 text-titanium">
                    {slot.days}
                    {slot.womenOnly && (
                      <span className="t-caption rounded-full border border-gold/50 bg-gold/10 px-2.5 py-0.5 text-gold-lift">
                        Women only
                      </span>
                    )}
                  </dt>
                  <dd className="t-body t-tabular font-semibold text-core-white">{slot.time}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" href={bookingHref}>
                Book on WhatsApp
              </Button>
              <Button variant="ghost" href={dietitian.instagram} className="gap-2.5">
                <SocialIcon platform="Instagram" className="size-4 shrink-0" />
                Instagram
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
