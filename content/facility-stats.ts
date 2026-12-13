export type FacilityStat = {
  value: string;
  label: string;
  icon: "maximize" | "users" | "trending-up" | "clock";
};

export type FacilityStats = {
  stats: FacilityStat[];
  verified: boolean;
};

export const facilityStats: FacilityStats = {
  stats: [
    { value: "10,900+", label: "SQ. FT. OF TRAINING SPACE", icon: "maximize" },
    { value: "9+", label: "FITNESS COACHES", icon: "users" },
    // Registrations during November 2026, the club's first month.
    { value: "450+", label: "FIRST-MONTH REGISTRATIONS", icon: "trending-up" },
    { value: "19", label: "HOURS OPEN DAILY", icon: "clock" },
  ],
  verified: true,
};
