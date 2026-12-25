import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import {
  PreRegistrationForm,
  PreRegistrationFormFromUrl,
} from "@/components/pre-register/pre-registration-form";

export const metadata: Metadata = {
  alternates: { canonical: "/pre-register" },
  title: "Membership Registration",
  description:
    "Choose a Core Club membership in Faisalabad, pay by bank transfer, and send your receipt on WhatsApp for manual verification.",
};

export default function PreRegisterPage() {
  return (
    <div className="section-cc min-h-screen bg-core-black">
      <div className="container-cc">
        <div className="mx-auto max-w-[900px]">
          <Link
            href="/#membership"
            className="t-button inline-flex min-h-11 items-center text-titanium hover:text-core-white"
          >
            ← BACK TO MEMBERSHIPS
          </Link>

          <header className="mt-10 border-b border-hairline-strong pb-9 sm:mt-14">
            <p className="t-eyebrow text-gold-lift">
              MEMBERSHIP REGISTRATION
            </p>
            <h1 className="t-h2 headline-solid mt-6">Join the Club</h1>
            <p className="t-body mt-5 max-w-[52ch] text-titanium">
              Choose a plan and enter your details. Pay by bank transfer, then
              send your receipt on WhatsApp for Core Club to verify.
            </p>
          </header>

          <Suspense fallback={<PreRegistrationForm />}>
            <PreRegistrationFormFromUrl />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
