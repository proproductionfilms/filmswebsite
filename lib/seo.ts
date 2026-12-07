import type { Metadata } from "next";

export const SITE_URL = "https://proproductionfilms.in";
export const SITE_NAME = "Pro Production Films";
export const SITE_EMAIL = "connect@proproductionfilms.in";
export const SITE_PHONES = ["+91-88845-67124", "+91-88845-61212"];
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

export const SITE_DESCRIPTION =
  "Pro Production Films is a Bengaluru-based film production house crafting corporate films, industrial documentaries, institutional stories, and live event cinematography across India.";

export const CORE_KEYWORDS = [
  "Pro Production Films",
  "corporate film production Bengaluru",
  "corporate video production India",
  "industrial documentary filmmakers",
  "institutional documentary films",
  "corporate event videography Bengaluru",
  "brand films Bangalore",
  "documentary production house Karnataka",
];

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
};

/** Build consistent page-level Metadata with canonical URL, OpenGraph, and Twitter cards. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = SITE_NAME,
}: PageSeoOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path;
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    keywords: Array.from(new Set([...CORE_KEYWORDS, ...keywords])),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalPath,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description: SITE_DESCRIPTION,
    email: SITE_EMAIL,
    telephone: SITE_PHONES[0],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Corporate Film Production",
      "Industrial Documentary Filmmaking",
      "Institutional Storytelling",
      "Corporate Event Videography",
      "Cinematography",
      "Sound Design",
    ],
    contactPoint: SITE_PHONES.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone,
      email: SITE_EMAIL,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Kannada"],
    })),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

type VideoSchemaItem = {
  name: string;
  description: string;
  thumbnailPath: string;
  contentPath?: string;
};

export function getVideoCollectionSchema({
  pageName,
  pageDescription,
  path,
  items,
}: {
  pageName: string;
  pageDescription: string;
  path: string;
  items: VideoSchemaItem[];
}) {
  const pageUrl = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageName,
    description: pageDescription,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "VideoObject",
          name: item.name,
          description: item.description,
          thumbnailUrl: `${SITE_URL}${item.thumbnailPath}`,
          ...(item.contentPath
            ? { contentUrl: `${SITE_URL}${item.contentPath}` }
            : {}),
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
      })),
    },
  };
}
