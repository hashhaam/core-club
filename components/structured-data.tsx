import { hours } from "@/content/hours";
import { location } from "@/content/location";
import { memberships } from "@/content/memberships";
import { site } from "@/content/site";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Tells search engines the site's name and the gym's address, hours and phone. */
export function StructuredData() {
  const monthlyCosts = memberships.plans.map((plan) => plan.discountedPrice / plan.durationMonths);
  const price = (amount: number) => amount.toLocaleString("en-US");

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: ["CoreClub", "Core Club Gym"],
        url: `${site.url}/`,
        publisher: { "@id": `${site.url}/#gym` },
      },
      {
        "@type": "ExerciseGym",
        "@id": `${site.url}/#gym`,
        name: site.name,
        slogan: site.slogan,
        description: site.positioning,
        url: `${site.url}/`,
        logo: `${site.url}/icons/icon-512.png`,
        image: [
          `${site.url}/images/club/gym-floor.webp`,
          `${site.url}/images/club/hero-poster.webp`,
        ],
        telephone: `+92${location.phone.replace(/\D/g, "").replace(/^0/, "")}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: location.addressLines.join(", "),
          addressLocality: location.city,
          addressRegion: "Punjab",
          postalCode: location.postal,
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: location.geo.lat,
          longitude: location.geo.lng,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: DAYS,
          opens: hours.opens,
          closes: hours.closes,
        },
        priceRange: `PKR ${price(Math.min(...monthlyCosts))} - ${price(Math.max(...monthlyCosts))} per month`,
        sameAs: site.social.filter((profile) => profile.verified).map((profile) => profile.href),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops content from closing the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
