export type SiteConfig = {
  name: string;
  slogan: string;
  positioning: string;
  url: string;
  nav: Array<{ label: string; href: string }>;
  social: Array<{ platform: string; href: string; verified: boolean }>;
  membershipCtaLabel: string;
  heroSecondaryLabel: string;
};

export const site: SiteConfig = {
  name: "Core Club",
  slogan: "Built From The Core",
  positioning:
    "Train with purpose. Recover with intention. Experience a premium fitness club in D Ground, Faisalabad.",
  url: "https://coreclub.pk",
  nav: [
    { label: "Facilities", href: "/#facilities" },
    { label: "Memberships", href: "/#membership" },
    { label: "Coaching", href: "/#coaching" },
    { label: "Nutrition", href: "/#nutrition" },
    { label: "Timings", href: "/#timings" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    {
      platform: "Instagram",
      href: "https://instagram.com/coreclubgym",
      verified: true,
    },
    {
      platform: "Facebook",
      href: "https://facebook.com/coreclubgym",
      verified: true,
    },
    {
      platform: "TikTok",
      href: "https://www.tiktok.com/@coreclubgym",
      verified: true,
    },
    {
      platform: "LinkedIn",
      href: "https://www.linkedin.com/company/core-club-gym",
      verified: true,
    },
  ],
  membershipCtaLabel: "JOIN THE CLUB",
  heroSecondaryLabel: "EXPLORE THE CLUB",
};
