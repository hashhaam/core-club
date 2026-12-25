export type Zone = {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  imageAlt: string;
  /** CSS object-position, for photos whose subject sits off centre. */
  imagePosition?: string;
  verified: boolean;
};

export const zones: Zone[] = [
  {
    slug: "free-weights",
    name: "Free Weights",
    description: "Dedicated space for free-weight strength training.",
    image: "/images/zones/dumbbell-racks.webp",
    imageAlt: "Three-tier dumbbell racks and adjustable benches in front of arched mirrors",
    verified: true,
  },
  {
    slug: "machines",
    name: "Machines",
    description: "A focused machine zone for controlled strength work.",
    image: "/images/zones/machine-floor.webp",
    imageAlt: "Plate-loaded strength machines along the main training floor",
    verified: true,
  },
  {
    slug: "cardio",
    name: "Cardio",
    description: "A dedicated area for cardio sessions, warm-ups and conditioning.",
    image: "/images/zones/cardio-floor.webp",
    imageAlt: "Curved and motorised treadmills in the cardio area",
    verified: true,
  },
  {
    slug: "yoga-functional",
    name: "Yoga & Functional",
    description: "Open floor space for mobility, boxing and functional work.",
    image: "/images/zones/yoga-functional.webp",
    imageAlt: "Open studio floor with a punching bag, plyo boxes, exercise balls and mats",
    imagePosition: "50% 35%",
    verified: true,
  },
];
