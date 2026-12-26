import { StructuredData } from "@/components/structured-data";
import { Hero } from "@/components/sections/hero";
import { Reception } from "@/components/sections/reception";
import { StrengthFloor } from "@/components/sections/strength-floor";
import { Equipment } from "@/components/sections/equipment";
import { Coaching } from "@/components/sections/coaching";
import { Nutrition } from "@/components/sections/nutrition";
import { Physiotherapy } from "@/components/sections/physiotherapy";
import { Membership } from "@/components/sections/membership";
import { GymTimings } from "@/components/sections/gym-timings";
import { TheClub } from "@/components/sections/the-club";

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Reception />
      <StrengthFloor />
      <Equipment />
      <Coaching />
      <Nutrition />
      <Physiotherapy />
      <Membership />
      <GymTimings />
      <TheClub />
    </>
  );
}
