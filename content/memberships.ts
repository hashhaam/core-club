export type MembershipPlan = {
  slug: string;
  durationMonths: 1 | 3 | 6 | 12;
  tagline: string;
  regularPrice: number;
  discountedPrice: number;
  /** Anything this plan adds on top of the shared inclusions. */
  extras?: string[];
};

export type InclusionGroup = {
  title: string;
  icon: "dumbbell" | "steam" | "key";
  items: string[];
};

export type Memberships = {
  plans: MembershipPlan[];
  /** What every plan covers, shown once for all of them. Plan-only items go in `extras`. */
  inclusions: InclusionGroup[];
  inclusionsNote: string;
  currency: "Rs.";
  registrationFee: {
    regular: number;
    current: number;
  };
  verified: boolean;
};

export const memberships: Memberships = {
  plans: [
    { slug: "1-month", durationMonths: 1, tagline: "Get started", regularPrice: 10000, discountedPrice: 7000 },
    { slug: "3-months", durationMonths: 3, tagline: "Build the routine", regularPrice: 27000, discountedPrice: 18000 },
    { slug: "6-months", durationMonths: 6, tagline: "Stay consistent", regularPrice: 48000, discountedPrice: 33000, extras: ["Ice bath access"] },
    { slug: "12-months", durationMonths: 12, tagline: "Commit to the year", regularPrice: 84000, discountedPrice: 60000, extras: ["Ice bath access"] },
  ],
  inclusions: [
    {
      title: "Train",
      icon: "dumbbell",
      items: [
        "Free weights and strength machines",
        "Treadmills, bikes and cardio floor",
        "Functional and boxing area",
        "Yoga, zumba and karate classes",
      ],
    },
    {
      title: "Recover",
      icon: "steam",
      items: ["Steam room", "Massage chairs", "Towel service", "Café seating"],
    },
    {
      title: "Every visit",
      icon: "key",
      items: [
        "Public lockers",
        "Showers and changing rooms",
        "Member app",
        "WiFi and plaza parking",
      ],
    },
  ],
  inclusionsNote: "Executive lockers are optional and charged separately.",
  currency: "Rs.",
  registrationFee: { regular: 5000, current: 0 },
  verified: true,
};

const priceFormatter = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 2 });

export function formatMembershipPrice(amount: number): string {
  return `${memberships.currency} ${priceFormatter.format(amount)}`;
}
