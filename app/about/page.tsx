import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  buildPageMetadata,
  getBreadcrumbSchema,
} from "@/lib/seo";

const ABOUT_DESCRIPTION =
  "Discover Pro Production Films' 4-pillar filmmaking methodology: Research & Discovery, Cinematic Craft, Sound & Emotion, and Editing & Legacy for enduring documentaries and corporate films.";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us & 4-Pillar Filmmaking Methodology",
  description: ABOUT_DESCRIPTION,
  path: "/about",
  keywords: [
    "about Pro Production Films",
    "documentary filmmaking methodology",
    "corporate film production team Bengaluru",
    "cinematography and sound design India",
  ],
});

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    name: `About ${SITE_NAME} — Craft & Methodology`,
    description: ABOUT_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={[aboutSchema, breadcrumbSchema]} />
      <AboutClient />
    </>
  );
}
