import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { OutlineIcon } from "@/components/ui/outline-icon";
import { formatMembershipPrice, memberships, type MembershipPlan } from "@/content/memberships";

/** A barbell that gains a plate per side as the term gets longer. */
function BarbellIcon({ plates, className }: { plates: number; className: string }) {
  const heights = [26, 22, 17, 12];

  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 72 32" fill="none" className={className}>
      <path d="M1 16h70" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {heights.slice(0, plates).flatMap((height, index) => {
        const offset = index * 5.5;
        return [
          <rect key={`l${index}`} x={21 - offset} y={16 - height / 2} width="3.6" height={height} rx="1.8" fill="currentColor" />,
          <rect key={`r${index}`} x={47.4 + offset} y={16 - height / 2} width="3.6" height={height} rx="1.8" fill="currentColor" />,
        ];
      })}
    </svg>
  );
}

function Tick({ children, className = "text-titanium" }: { children: string; className?: string }) {
  return (
    <li className={`t-small flex items-start gap-3 ${className}`}>
      <OutlineIcon name="check" className="mt-[3px] size-4 shrink-0 text-gold" />
      <span className="min-w-0">{children}</span>
    </li>
  );
}

function planTicks(plan: MembershipPlan, bestValue: boolean, monthlyPrice: number): string[] {
  const { registrationFee } = memberships;
  const versusMonthly = monthlyPrice * plan.durationMonths - plan.discountedPrice;

  return [
    "Gym, steam, classes and lockers",
    `Save ${formatMembershipPrice(plan.regularPrice - plan.discountedPrice)} on the regular price`,
    ...(plan.durationMonths > 1 && versusMonthly > 0
      ? [`${formatMembershipPrice(versusMonthly)} less than paying monthly`]
      : []),
    ...(registrationFee.current === 0
      ? [`No ${formatMembershipPrice(registrationFee.regular)} registration fee`]
      : []),
    ...(bestValue ? ["Lowest monthly cost"] : []),
  ];
}

export function Membership() {
  if (!memberships.verified) return null;

  const { plans, inclusions, inclusionsNote } = memberships;
  const lowestMonthlyCost = Math.min(
    ...plans.map((plan) => plan.discountedPrice / plan.durationMonths),
  );
  const monthlyPrice = plans.find((plan) => plan.durationMonths === 1)?.discountedPrice ?? 0;

  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="section-cc scroll-mt-16 border-t border-hairline-strong bg-core-black lg:scroll-mt-[76px]"
    >
      <div className="container-cc">
        <Reveal>
          <p className="t-eyebrow text-gold-lift">MEMBERSHIP</p>
          <h2 id="membership-heading" className="t-h2 headline-solid mt-6">
            <span className="block">Stay longer.</span> Pay less each month.
          </h2>
          <p className="t-body mt-6 max-w-[52ch] text-titanium">
            Every plan covers the gym floor, steam room, classes and lockers. The 6 and
            12-month plans add the ice bath.
          </p>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, index) => {
            const monthlyCost = plan.discountedPrice / plan.durationMonths;
            const bestValue = monthlyCost === lowestMonthlyCost;
            const term = `${plan.durationMonths} ${plan.durationMonths === 1 ? "month" : "months"}`;

            return (
              <Reveal
                as="li"
                key={plan.slug}
                delay={index * 0.06}
                className={`relative flex min-w-0 flex-col rounded-cc-md border p-6 sm:p-7 ${
                  bestValue
                    ? "border-gold/60 bg-[linear-gradient(170deg,rgba(200,162,74,0.16),rgba(19,20,24,1)_46%)] shadow-[0_0_48px_rgba(200,162,74,0.10)]"
                    : "border-hairline-strong bg-surface-1"
                }`}
              >
                <div className="flex min-h-8 items-center justify-between gap-3">
                  <BarbellIcon
                    plates={index + 1}
                    className={`h-8 w-[72px] ${bestValue ? "text-gold" : "text-titanium"}`}
                  />
                  {bestValue && (
                    <p className="t-eyebrow rounded-full bg-gold px-3 py-2 text-[10px]! tracking-[0.12em]! text-core-black">
                      Best value
                    </p>
                  )}
                </div>

                <h3 className="t-h3 mt-6 text-core-white capitalize">{term}</h3>
                <p className="t-small mt-1 text-titanium">{plan.tagline}</p>

                <dl className="mt-6">
                  <dt className="sr-only">Regular price</dt>
                  <dd className="t-small t-tabular text-muted">
                    <s>{formatMembershipPrice(plan.regularPrice)}</s>
                  </dd>
                  <dt className="sr-only">Membership total</dt>
                  <dd className="t-stat mt-1 text-[clamp(2rem,2.5vw,2.375rem)]! whitespace-nowrap text-core-white">
                    {formatMembershipPrice(plan.discountedPrice)}
                  </dd>
                  <dt className="sr-only">Monthly equivalent</dt>
                  <dd className="t-small t-tabular mt-2 text-titanium">
                    {plan.durationMonths === 1
                      ? "For one month"
                      : `${formatMembershipPrice(monthlyCost)} a month, paid upfront`}
                  </dd>
                </dl>

                <Button
                  variant={bestValue ? "primary" : "secondary"}
                  href={`/pre-register?plan=${plan.slug}`}
                  className="mt-6 w-full px-4!"
                >
                  Choose {term}
                </Button>

                <ul className="mt-6 space-y-3 border-t border-hairline-strong pt-6">
                  {plan.extras?.map((extra) => (
                    <Tick key={extra} className="font-semibold! text-core-white">
                      {extra}
                    </Tick>
                  ))}
                  {planTicks(plan, bestValue, monthlyPrice).map((tick) => (
                    <Tick key={tick}>{tick}</Tick>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-4 rounded-cc-md border border-hairline-strong bg-surface-1 p-6 sm:p-8 lg:p-10">
          <h3 className="t-h3 text-core-white">Included in every plan</h3>
          <div className="mt-8 grid gap-8 md:grid-cols-3 lg:gap-12">
            {inclusions.map((group) => (
              <div key={group.title}>
                <div className="flex items-center gap-3 border-b border-hairline-strong pb-4">
                  <OutlineIcon name={group.icon} className="size-6 text-gold" />
                  <h4 className="t-eyebrow text-core-white">{group.title}</h4>
                </div>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <Tick key={item} className="text-core-white">
                      {item}
                    </Tick>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="t-small mt-8 border-t border-hairline-strong pt-6 text-titanium">
            {inclusionsNote} Pay by bank transfer and send your receipt on WhatsApp for verification.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
