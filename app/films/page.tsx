import type { Metadata } from "next";
import FilmsClient from "@/components/FilmsClient";
import { JsonLd } from "@/components/JsonLd";
import { FILM_CARDS } from "@/lib/catalog";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getVideoCollectionSchema,
} from "@/lib/seo";

const FILMS_DESCRIPTION =
  "Watch curated corporate films, industrial documentaries, and institutional stories by Pro Production Films for South Western Railway, IISc, Schneider Electric, Kewaunee, Bhuler, AIMS, and ICTS.";

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Films & Industrial Documentaries",
  description: FILMS_DESCRIPTION,
  path: "/films",
  keywords: [
    "corporate films portfolio",
    "industrial documentary films India",
    "institutional documentary Bengaluru",
    "IISc documentary film",
    "Schneider Electric corporate film",
    "South Western Railway film",
  ],
});

export default function FilmsPage() {
  const collectionSchema = getVideoCollectionSchema({
    pageName: "Films — Corporate & Institutional Documentaries",
    pageDescription: FILMS_DESCRIPTION,
    path: "/films",
    items: FILM_CARDS.map((card) => ({
      name: `${card.title} — ${card.subtitle}`,
      description: card.description,
      thumbnailPath: card.image,
      contentPath: card.videoSrc || card.videos?.[0]?.videoSrc,
    })),
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Films", path: "/films" },
  ]);

  return (
    <>
      <JsonLd data={[collectionSchema, breadcrumbSchema]} />
      <FilmsClient />
    </>
  );
}
