import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { formatMembershipPrice, memberships } from "@/content/memberships";
import { site } from "@/content/site";

export function Membership() {
  if (!memberships.verified) return null;

  const lowestMonthlyCost = Math.min(
    ...memberships.plans.map((plan) => plan.discountedPrice / plan.durationMonths),
  );
  const registrationFee = memberships.registrationFee;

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
            Membership Plans
          </h2>
          <p className="t-body mt-6 max-w-[66ch] text-titanium">
            Choose a term that suits your training and see the total for each plan.
          </p>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {memberships.plans.map((plan, index) => {
            const monthlyCost = plan.discountedPrice / plan.durationMonths;
            const bestValue = monthlyCost === lowestMonthlyCost;

            return (
              <Reveal
                as="li"
                key={plan.slug}
                delay={index * 0.06}
                className={`flex min-w-0 flex-col rounded-cc-sm border bg-surface-1 p-6 ${bestValue ? "border-gold/45" : "border-hairline-strong"}`}
              >
                <h3 className="t-h3 text-core-white">
                  {plan.durationMonths} {plan.durationMonths === 1 ? "MONTH" : "MONTHS"}
                </h3>
                <dl className="mt-5 border-t border-hairline-strong pt-5">
                  <div>
                    <dt className="sr-only">Original price</dt>
                    <dd className="t-small t-tabular text-muted">
                      <s>{formatMembershipPrice(plan.regularPrice)}</s>
                    </dd>
                  </div>
                  <div className="mt-2">
                    <dt className="t-eyebrow text-titanium">MEMBERSHIP TOTAL</dt>
                    <dd className="t-stat mt-2 text-[clamp(2rem,2.45vw,2.375rem)]! text-core-white">
                      {formatMembershipPrice(plan.discountedPrice)}
                    </dd>
                  </div>
                  {plan.durationMonths > 1 && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-1.5 text-muted">
                      <dt className="t-caption">Monthly equivalent</dt>
                      <dd className="t-caption t-tabular">{formatMembershipPrice(monthlyCost)}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-hairline-strong pt-3">
                    <p className="t-small t-tabular text-titanium">
                      Save {formatMembershipPrice(plan.regularPrice - plan.discountedPrice)}
                    </p>
                    {bestValue && <p className="t-eyebrow text-gold-lift">BEST VALUE</p>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-5 grid gap-5 rounded-cc-sm border border-hairline-strong bg-surface-1 p-6 sm:grid-cols-2 sm:items-center lg:p-8">
          <div>
            <p className="t-eyebrow text-muted">REGISTRATION FEE</p>
            <p className="t-small t-tabular mt-3 text-muted">
              <s>{formatMembershipPrice(registrationFee.regular)}</s>
            </p>
          </div>
          <p className="t-body text-core-white sm:border-l sm:border-hairline-strong sm:pl-8">
            <span className="t-h3 inline-block text-gold-lift">
              {registrationFee.current === 0
                ? "FREE"
                : formatMembershipPrice(registrationFee.current)}
            </span>
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-5 border-t border-hairline-strong pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-small text-titanium">
            Pay by bank transfer and send your receipt on WhatsApp for verification.
          </p>
          <Button variant="primary" href="/pre-register">
            {site.membershipCtaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
