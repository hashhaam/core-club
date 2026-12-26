export type FacilityTile = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  /** CSS object-position, for photos whose subject sits off centre. */
  imagePosition?: string;
  /** Stock photo standing in until the club has its own. Shows a small label. */
  representative?: boolean;
  size: "feature" | "wide" | "standard";
};

export type ServiceIcon =
  | "shower"
  | "smartphone"
  | "towel"
  | "parking"
  | "power"
  | "bowl"
  | "activity"
  | "snowflake";

export type Amenities = {
  tiles: FacilityTile[];
  classes: { names: string[]; note: string };
  services: Array<{ name: string; icon: ServiceIcon }>;
  verified: boolean;
};

/**
 * Training areas live in content/zones.ts. The dietitian and physiotherapist are
 * only named here; their details live in their own homepage sections.
 */
export const amenities: Amenities = {
  tiles: [
    {
      slug: "cafe",
      name: "Café Seating",
      description: "Slow down before or after your session.",
      image: "/images/facilities/cafe.webp",
      imageAlt: "Café tables in front of a brick wall with the illuminated Core Club sign",
      imagePosition: "0% 30%",
      size: "feature",
    },
    {
      slug: "steam",
      name: "Steam Room",
      description: "Heat to loosen up once the work is done.",
      image: "/images/facilities/steam-room.webp",
      imageAlt: "",
      imagePosition: "50% 38%",
      representative: true,
      size: "wide",
    },
    {
      slug: "ice-bath",
      name: "Ice Bath",
      description: "Included with 6 and 12-month plans.",
      image: "/images/facilities/ice-bath.webp",
      imageAlt: "",
      imagePosition: "50% 70%",
      representative: true,
      size: "standard",
    },
    {
      slug: "massage-chairs",
      name: "Massage Chairs",
      description: "Two chairs to unwind after training.",
      image: "/images/facilities/massage-chairs.webp",
      imageAlt: "Two massage chairs beside a frosted glass wall",
      imagePosition: "35% 50%",
      size: "standard",
    },
    {
      slug: "fuel-bar",
      name: "Fuel Bar",
      description: "Protein, creatine and pre-workout.",
      image: "/images/facilities/fuel-bar.webp",
      imageAlt: "Lit supplement shelves behind the marble reception counter",
      imagePosition: "45% 60%",
      size: "standard",
    },
    {
      slug: "lockers",
      name: "Lockers",
      description: "Public lockers. Executive lockers cost a separate Rs. 2,000.",
      image: "/images/facilities/locker-room.webp",
      imageAlt: "Backlit mirror above three basins, with lockers reflected behind",
      imagePosition: "50% 40%",
      size: "standard",
    },
    {
      slug: "biometric-entry",
      name: "Biometric Entry",
      description: "Face recognition at the turnstile.",
      image: "/images/facilities/biometric-entry.webp",
      imageAlt: "Biometric access terminal mounted on an entry turnstile",
      imagePosition: "52% 30%",
      size: "standard",
    },
  ],
  classes: {
    names: ["Yoga", "Zumba", "Karate"],
    note: "Ask the team for the current schedule.",
  },
  services: [
    { name: "Showers & Changing Rooms", icon: "shower" },
    { name: "Member App", icon: "smartphone" },
    { name: "Hygienic Towel Service", icon: "towel" },
    { name: "Plaza Parking", icon: "parking" },
    { name: "Full Power Backup", icon: "power" },
    { name: "In-house Dietitian", icon: "bowl" },
    { name: "In-house Physiotherapist", icon: "activity" },
    { name: "Fully Air Conditioned", icon: "snowflake" },
  ],
  verified: true,
};
