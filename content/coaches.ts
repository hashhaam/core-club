export type Coach = {
  slug: string;
  name: string;
  role: string;
  /** One line, such as a certification or years of experience. */
  credential: string;
  specialities: string[];
  /** Portrait photo, 4:5, at least 900 x 1125 px, in public/images/coaches/. */
  portrait: string | null;
};

/**
 * Add real coaches here and the section goes live by itself, for example:
 * {
 *   slug: "first-last",
 *   name: "First Last",
 *   role: "Strength Coach",
 *   credential: "Certification or years of experience",
 *   specialities: ["Strength", "Fat loss"],
 *   portrait: "/images/coaches/first-last.webp",
 * }
 */
export const coaches: Coach[] = [];

/** Shown locally and on preview links only. Never on the live site. */
export const placeholderCoaches: Coach[] = [
  "Strength Coach",
  "Fat Loss Coach",
  "Women's Coach",
  "Functional Coach",
].map((role, index) => ({
  slug: `placeholder-${index + 1}`,
  name: "Coach Name",
  role,
  credential: "Certification or experience",
  specialities: ["Speciality", "Speciality"],
  portrait: null,
}));
