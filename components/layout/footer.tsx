import Image from "next/image";
import Link from "next/link";

import { hours } from "@/content/hours";
import { location } from "@/content/location";
import { site } from "@/content/site";
import { SocialIcon } from "@/components/layout/social-icon";

function formatTime(time: string): string {
  const [hour, minutes] = time.split(":");
  const numericHour = Number(hour);
  const clockHour = numericHour % 12 || 12;
  const minuteLabel = minutes === "00" ? "" : `:${minutes}`;
  return `${clockHour}${minuteLabel} ${numericHour < 12 ? "AM" : "PM"}`;
}

function MapPinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.78 19.78 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.78 19.78 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.92.33 1.82.62 2.68a2 2 0 0 1-.45 2.11L8 9.79a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.29 1.76.5 2.68.62A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function PlusIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

function NavigateLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={className}>
      {site.nav.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="t-small text-titanium transition-colors hover:text-core-white"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function TimingsContent() {
  if (!hours.verified) return null;

  return (
    <div className="t-small t-tabular space-y-4 text-titanium">
      <div className="text-core-white">
        <p>
          GENERAL TIMINGS {formatTime(hours.opens)}-{formatTime(hours.closes)}
        </p>
      </div>
      <ul className="space-y-2">
        {hours.dailySegments.map((segment) => (
          <li key={segment.start} className="flex justify-start gap-6">
            <span className="min-w-[6.5rem]">{segment.label}</span>
            <span className="text-core-white">
              {formatTime(segment.start)}-{formatTime(segment.end)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function VisitContent() {
  if (!location.verified) return null;

  return (
    <div className="space-y-5">
      <address className="t-small text-titanium not-italic">
        <div className="flex items-start gap-3">
          <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-core-white" />
          <div>
            <p>
              {location.addressLines.join(", ")}, {location.city}{" "}
              {location.postal}
            </p>
          </div>
        </div>
      </address>
      <div className="t-small space-y-3 text-titanium">
        <a
          href={`tel:${location.phone.replace(/\D/g, "")}`}
          className="flex items-center gap-3 transition-colors hover:text-core-white"
        >
          <PhoneIcon className="h-4 w-4 shrink-0 text-core-white" />
          <span>{location.phone}</span>
        </a>
        <a
          href={`https://wa.me/${location.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 transition-colors hover:text-core-white"
        >
          <SocialIcon platform="WhatsApp" className="size-4 shrink-0 text-core-white" />
          <span>{location.whatsapp}</span>
        </a>
      </div>
      <ul className="flex items-center gap-4 pt-1">
        {site.social
          .filter((social) => social.verified)
          .map((social) => (
            <li key={social.platform}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.platform}
                className="inline-flex text-titanium transition-colors hover:text-core-white"
              >
                <SocialIcon platform={social.platform} />
              </a>
            </li>
          ))}
      </ul>
    </div>
  );
}

function FooterAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-b border-hairline-strong py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <span className="t-eyebrow text-titanium">{title}</span>
        <PlusIcon className="h-4 w-4 shrink-0 text-core-white transition-transform group-open:rotate-45" />
      </summary>
      <div className="pt-5">{children}</div>
    </details>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-hairline-strong bg-core-black py-16 lg:py-20">
      <div className="container-cc">
        <div className="grid grid-cols-1 gap-8 md:hidden">
          <div>
            <Image
              src="/logo/footer-lockup.png"
              alt="Core Club — Built From The Core"
              width={582}
              height={783}
              className="h-36 w-auto"
              loading="eager"
              unoptimized
            />
          </div>
          <div className="border-t border-hairline-strong">
            <FooterAccordion title="NAVIGATE">
              <NavigateLinks className="space-y-3" />
            </FooterAccordion>
            <FooterAccordion title="GYM TIMINGS">
              <TimingsContent />
            </FooterAccordion>
            <FooterAccordion title="INFORMATION">
              <VisitContent />
            </FooterAccordion>
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-12">
          <div>
            <Image
              src="/logo/footer-lockup.png"
              alt="Core Club — Built From The Core"
              width={582}
              height={783}
              className="h-40 w-auto"
              loading="eager"
              unoptimized
            />
          </div>
          <div>
            <h2 className="t-eyebrow text-titanium">NAVIGATE</h2>
            <NavigateLinks className="mt-6 space-y-3" />
          </div>
          <div>
            <h2 className="t-eyebrow text-titanium">GYM TIMINGS</h2>
            <div className="mt-6">
              <TimingsContent />
            </div>
          </div>
          <div>
            <h2 className="t-eyebrow text-titanium">INFORMATION</h2>
            <div className="mt-6">
              <VisitContent />
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-hairline-strong pt-8 text-center lg:text-left">
          <p className="t-caption text-muted">
            © {new Date().getFullYear()} Core Club. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
