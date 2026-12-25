export type DietitianService = {
  name: string;
  description: string;
  icon: "scale" | "dumbbell" | "medical" | "bowl" | "activity" | "clipboard";
};

export const dietitian = {
  name: "Dt. Aqsa Qayyum",
  role: "Nutrition Expert & Wellness Coach",
  credentials: ["BS Human Nutrition & Dietetics", "MPhil Food & Nutrition (China)"],
  portrait: "/images/club/dietitian-portrait.webp",
  instagram: "https://www.instagram.com/dietitian_aqsaqayyum",
  availability: [
    { days: "Monday to Friday", time: "6:30 PM – 9:30 PM", womenOnly: false },
    // Falls inside the club's women-only hours, so men cannot attend.
    { days: "Saturday", time: "1 PM – 3 PM", womenOnly: true },
  ],
  services: [
    {
      name: "Weight Management",
      description: "Plans for losing, gaining or maintaining weight.",
      icon: "scale",
    },
    {
      name: "Muscle Gain & Fat Loss",
      description: "High-protein plans built around your workouts.",
      icon: "dumbbell",
    },
    {
      name: "Personalised Meal Plans",
      description: "Meals and portions that fit your day.",
      icon: "bowl",
    },
    {
      name: "Sports & Gym Nutrition",
      description: "Pre and post-workout food, hydration and supplement guidance.",
      icon: "activity",
    },
    {
      name: "Medical Nutrition",
      description:
        "Diet support alongside your doctor's care for PCOS, thyroid, diabetes, blood pressure and digestion.",
      icon: "medical",
    },
    {
      name: "Progress Tracking",
      description: "One-to-one sessions, clear goals and weekly follow-ups.",
      icon: "clipboard",
    },
  ] satisfies DietitianService[],
  verified: true,
};
