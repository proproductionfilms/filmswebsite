import type { Metadata } from "next";
import Link from "next/link";
import HomeClient from "@/components/HomeClient";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_NAME} | Corporate Films, Documentaries & Event Production in Bengaluru`,
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: [
    "corporate film makers Bengaluru",
    "industrial documentary India",
    "institutional storytelling films",
    "event film production company",
  ],
});

export default function HomePage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: `${SITE_NAME} | Corporate Films, Documentaries & Event Production`,
    description: SITE_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <main className="w-screen h-screen overflow-hidden m-0 p-0">
      <JsonLd data={webPageSchema} />
      <section className="sr-only" aria-label="Pro Production Films Overview">
        <h1>Pro Production Films — Corporate Films, Industrial Documentaries &amp; Event Production</h1>
        <p>
          Pro Production Films is an independent production house in Bengaluru, Karnataka, India,
          specializing in corporate films, industrial documentaries, institutional stories, and live
          event cinematography for leading organizations across India.
        </p>
        <nav aria-label="Primary Site Navigation">
          <Link href="/films">Corporate &amp; Institutional Films</Link>
          <Link href="/events">Corporate Events &amp; Live Productions</Link>
          <Link href="/about">About Our Filmmaking Methodology</Link>
          <Link href="/contact">Contact Pro Production Films</Link>
        </nav>
      </section>
      <HomeClient />
    </main>
  );
}
