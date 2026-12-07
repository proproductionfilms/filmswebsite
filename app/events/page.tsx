import type { Metadata } from "next";
import EventsClient from "@/components/EventsClient";
import { JsonLd } from "@/components/JsonLd";
import { EVENT_CARDS } from "@/lib/catalog";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getVideoCollectionSchema,
} from "@/lib/seo";

const EVENTS_DESCRIPTION =
  "Explore live event films, conference highlights, and corporate summit productions by Pro Production Films for Microsoft, Western Digital, Deloitte, Caterpillar, Hauntfest, and Kempegowda International Airport.";

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Events & Live Event Films",
  description: EVENTS_DESCRIPTION,
  path: "/events",
  ogImage: "/events-gallery/microsoft.jpg",
  ogImageAlt: "Pro Production Films — Corporate Events & Live Event Cinematography",
  keywords: [
    "corporate event videography Bengaluru",
    "conference highlight film production",
    "live event cinematography India",
    "Microsoft event video",
    "Deloitte leadership conclave film",
    "enterprise summit video production",
  ],
});

export default function EventsPage() {
  const collectionSchema = getVideoCollectionSchema({
    pageName: "Events — Corporate Summits & Live Event Productions",
    pageDescription: EVENTS_DESCRIPTION,
    path: "/events",
    items: EVENT_CARDS.map((card) => ({
      name: `${card.title} — ${card.subtitle}`,
      description: card.description,
      thumbnailPath: card.image,
      contentPath: card.videoSrc,
    })),
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
  ]);

  return (
    <>
      <JsonLd data={[collectionSchema, breadcrumbSchema]} />
      <EventsClient />
    </>
  );
}
