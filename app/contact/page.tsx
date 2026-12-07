import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  buildPageMetadata,
  getBreadcrumbSchema,
} from "@/lib/seo";

const CONTACT_DESCRIPTION =
  "Contact Pro Production Films in Bengaluru for corporate films, industrial documentaries, institutional stories, and event coverage. Email connect@proproductionfilms.in or call +91 88845 67124.";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  keywords: [
    "contact Pro Production Films",
    "hire corporate video production Bengaluru",
    "documentary filmmakers contact India",
    "event filming inquiry Bangalore",
  ],
});

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: `Contact ${SITE_NAME}`,
    description: CONTACT_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={[contactSchema, breadcrumbSchema]} />
      <ContactClient />
    </>
  );
}
