export type MembershipPlan = {
  slug: string;
  durationMonths: 1 | 3 | 6 | 12;
  regularPrice: number;
  discountedPrice: number;
};

export type Memberships = {
  plans: MembershipPlan[];
  currency: "Rs.";
  registrationFee: {
    regular: number;
    current: number;
  };
  verified: boolean;
};

export const memberships: Memberships = {
  plans: [
    { slug: "1-month", durationMonths: 1, regularPrice: 10000, discountedPrice: 7000 },
    { slug: "3-months", durationMonths: 3, regularPrice: 27000, discountedPrice: 18000 },
    { slug: "6-months", durationMonths: 6, regularPrice: 48000, discountedPrice: 33000 },
    { slug: "12-months", durationMonths: 12, regularPrice: 84000, discountedPrice: 60000 },
  ],
  currency: "Rs.",
  registrationFee: { regular: 5000, current: 0 },
  verified: true,
};

const priceFormatter = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 2 });

export function formatMembershipPrice(amount: number): string {
  return `${memberships.currency} ${priceFormatter.format(amount)}`;
}
