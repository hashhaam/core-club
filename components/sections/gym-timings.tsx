import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { OutlineIcon } from "@/components/ui/outline-icon";
import { hours, type HoursSegment } from "@/content/hours";

function formatTime(time: string): string {
  const [hour, minutes] = time.split(":");
  const numericHour = Number(hour);
  const clockHour = numericHour % 12 || 12;
  const minuteLabel = minutes === "00" ? "" : `:${minutes}`;
  return `${clockHour}${minuteLabel} ${numericHour < 12 ? "AM" : "PM"}`;
}

function durationHours({ start, end }: HoursSegment): number {
  const [from, to] = [start, end].map((time) => {
    const [hour, minutes] = time.split(":").map(Number);
    return hour + minutes / 60;
  });
  return to > from ? to - from : to + 24 - from;
}

export function GymTimings() {
  if (!hours.verified) return null;

  // On desktop each block is as wide as the time it covers, so the row reads as a day.
  const columns = hours.dailySegments
    .map((segment) => `minmax(0, ${durationHours(segment)}fr)`)
    .join(" ");

  return (
    <section
      id="timings"
      aria-labelledby="timings-heading"
      className="section-cc scroll-mt-16 border-t border-hairline-strong bg-surface-1 lg:scroll-mt-[76px]"
    >
      {/* Keeps older links to /#womens-hours working. */}
      <span id="womens-hours" aria-hidden="true" className="block scroll-mt-16 lg:scroll-mt-[76px]" />
      <div className="container-cc">
        <Reveal className="relative flex aspect-[4/5] items-end overflow-hidden rounded-cc-lg border border-hairline-strong bg-surface-2 sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src="/images/club/gym-floor.webp"
            alt="The empty Core Club cardio floor with bikes, treadmills and lit arches"
            fill
            sizes="(max-width: 639px) 142vw, 1200px"
            className="object-cover object-[47%_50%] sm:object-[50%_34%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#0b0b0d_2%,rgba(11,11,13,0.78)_30%,transparent_68%)]"
          />
          <div className="relative p-6 sm:p-8 lg:p-10">
            <p className="t-eyebrow text-gold-lift">GYM TIMINGS</p>
            <h2 id="timings-heading" className="t-h2 headline-solid mt-4 max-w-[16ch] lg:max-w-none">
              {formatTime(hours.opens)} to {formatTime(hours.closes)}, every day.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <ol
            className="mt-4 grid gap-4 lg:grid-cols-(--day)"
            style={{ "--day": columns } as React.CSSProperties}
          >
            {hours.dailySegments.map((segment) => {
              const womenOnly = segment.type === "womens";
              const duration = durationHours(segment);

              return (
                <li
                  key={segment.start}
                  className={`flex min-w-0 flex-col rounded-cc-md border p-6 ${
                    womenOnly
                      ? "border-gold bg-[linear-gradient(135deg,rgba(200,162,74,0.30),rgba(200,162,74,0.08))] shadow-[0_0_48px_rgba(200,162,74,0.12)]"
                      : "border-hairline-strong bg-core-black"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className={`t-eyebrow leading-snug! tracking-[0.14em]! ${womenOnly ? "text-gold-lift" : "text-titanium"}`}>
                      {segment.label}
                    </p>
                    <OutlineIcon
                      name={womenOnly ? "venus" : "users"}
                      className={`size-5 shrink-0 ${womenOnly ? "text-gold-lift" : "text-titanium"}`}
                    />
                  </div>
                  <p className="t-h3 t-tabular mt-5 text-core-white">
                    {formatTime(segment.start)} – {formatTime(segment.end)}
                  </p>
                  <p className={`t-small mt-2 ${womenOnly ? "text-core-white" : "text-titanium"}`}>
                    {womenOnly
                      ? `The whole club, reserved for women for ${duration} hours a day.`
                      : "Open to men and women."}
                  </p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
