export type FilmVideoItem = {
  badge?: string;
  title: string;
  videoSrc: string;
  driveUrl: string;
};

export type FilmCard = {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  aspect: string;
  videoSrc?: string;
  driveUrl?: string;
  videos?: FilmVideoItem[];
};

export type EventCard = {
  id: number;
  number: string;
  heading: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  aspect: string;
  previewSrc: string;
  videoSrc: string;
  driveUrl: string;
};

export const FILM_CARDS: FilmCard[] = [
  {
    id: 1,
    number: "01",
    title: "Bangalore Division",
    subtitle: "South Western Railway",
    description:
      "Institutional documentary film highlighting South Western Railway's Bangalore Division operations, heritage, and infrastructure.",
    image: "/films-gallery/img1.png",
    aspect: "aspect-[16/10]",
    videoSrc: "/videos/railway.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1Mc2CpaIPt9IWtO-h6wpJCVrxwdMxXQ6R/preview",
  },
  {
    id: 2,
    number: "02",
    title: "Indian Institute of Science",
    subtitle: "A Legacy of Excellence",
    description:
      "Two-part institutional film series documenting the Indian Institute of Science (IISc) Bengaluru campus, research culture, and academic legacy.",
    image: "/films-gallery/img2.png",
    aspect: "aspect-[16/10]",
    videos: [
      {
        badge: "FILM 1",
        title: "Film 1 · IISc",
        videoSrc: "/videos/iisc-msc.mp4",
        driveUrl:
          "https://drive.google.com/file/d/1zeOIkrNbubq6VB_-a8cRxXiJ0ak2NY8I/preview",
      },
      {
        badge: "FILM 2",
        title: "Film 2 · IISc",
        videoSrc: "/videos/iisc-spell.mp4",
        driveUrl:
          "https://drive.google.com/file/d/1g1pzGLR4I6GHuyIg7c6wd5Y-jAP3TwTK/preview",
      },
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Schneider Electric",
    subtitle: "Industrial Infrastructure & Innovation",
    description:
      "Corporate industrial film for Schneider Electric showcasing smart energy infrastructure, manufacturing precision, and engineering innovation.",
    image: "/films-gallery/img3.png",
    aspect: "aspect-[16/10]",
    videoSrc: "/videos/schneider.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1qUR-DNEkjhObSY_kcSWSF733y1DkhKdw/preview",
  },
  {
    id: 4,
    number: "04",
    title: "Kewaunee Scientific Corporation",
    subtitle: "Laboratory Engineering & Architecture",
    description:
      "Corporate documentary capturing Kewaunee Scientific Corporation's precision laboratory engineering and architectural workspaces.",
    image: "/films-gallery/img4.png",
    aspect: "aspect-[16/10]",
    videoSrc: "/videos/kewaunee.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1OK-xFWIE6bImILskAqdgI5TiKj8WRd0j/preview",
  },
  {
    id: 5,
    number: "05",
    title: "Bhuler",
    subtitle: "Precision Engineering Documentary",
    description:
      "Industrial documentary film capturing precision manufacturing, automated systems, and engineering craft at Bhuler.",
    image: "/films-gallery/img5.png",
    aspect: "aspect-[16/10]",
    videoSrc: "/videos/bhuler.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1fac-wui6LNJf835-gB_av_C-DaowWokM/preview",
  },
  {
    id: 6,
    number: "06",
    title: "AIMS",
    subtitle: "Institutional Legacy & Healthcare",
    description:
      "Institutional story highlighting AIMS healthcare leadership, medical education, and community impact.",
    image: "/films-gallery/img6.png",
    aspect: "aspect-[16/10]",
    videoSrc: "/videos/aims.mp4",
    driveUrl:
      "https://drive.google.com/file/d/15wYwLdfGjyM99MjIdOhpB8QqKrpS5TKW/preview",
  },
  {
    id: 7,
    number: "07",
    title: "International Centre for Theoretical Sciences",
    subtitle: "Theoretical Physics & Research Campus",
    description:
      "Documentary film exploring the International Centre for Theoretical Sciences (ICTS) Bengaluru research campus and scientific community.",
    image: "/films-gallery/img7.png",
    aspect: "aspect-[16/10]",
    videoSrc: "/videos/icts.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1zGKGYpd7U5xbS-TyPsNtlxSG35bwHeAq/preview",
  },
];

export const EVENT_CARDS: EventCard[] = [
  {
    id: 1,
    number: "01",
    heading: "Microsoft",
    title: "Microsoft",
    subtitle: "Enterprise Technology Summit",
    description:
      "Corporate event coverage and highlight film for Microsoft's Enterprise Technology Summit.",
    image: "/events-gallery/microsoft.jpg",
    aspect: "aspect-[16/10]",
    previewSrc: "/videos/events/microsoft-preview.mp4",
    videoSrc: "/videos/events/microsoft.mp4",
    driveUrl:
      "https://drive.google.com/file/d/18i1sqBhHrKsk-AQOBuvbrzIX27ZKFZG9/preview",
  },
  {
    id: 2,
    number: "02",
    heading: "Western Digital",
    title: "Western Digital",
    subtitle: "Corporate Highlights & Partner Summit",
    description:
      "Multi-camera event film capturing keynote moments and partner highlights at the Western Digital Corporate Summit.",
    image: "/events-gallery/wd.jpg",
    aspect: "aspect-[16/10]",
    previewSrc: "/videos/events/wd-preview.mp4",
    videoSrc: "/videos/events/wd.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1Ak_ryhDLKMKbjDMTylfU7l5ggsC9xyp4/preview",
  },
  {
    id: 3,
    number: "03",
    heading: "Hauntfest",
    title: "Hauntfest",
    subtitle: "Immersive Festival & Live Stage Production",
    description:
      "Dynamic live-stage cinematography and festival highlight production for Hauntfest.",
    image: "/events-gallery/hauntfest.jpg",
    aspect: "aspect-[16/10]",
    previewSrc: "/videos/events/hauntfest-preview.mp4",
    videoSrc: "/videos/events/hauntfest.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1HOR_CIYjQTsRATTs8dVAG-5G96YmuMto/preview",
  },
  {
    id: 4,
    number: "04",
    heading: "Deloitte",
    title: "Deloitte",
    subtitle: "Leadership Conclave & Corporate Gala",
    description:
      "Executive event film documenting Deloitte's Leadership Conclave and corporate gala.",
    image: "/events-gallery/deloitte.jpg",
    aspect: "aspect-[16/10]",
    previewSrc: "/videos/events/deloitte-preview.mp4",
    videoSrc: "/videos/events/deloitte.mp4",
    driveUrl:
      "https://drive.google.com/file/d/1obKzY4fkkWoQPH6PU9B2FQMs_FmQLhXG/preview",
  },
  {
    id: 5,
    number: "05",
    heading: "Airport Moksha Event",
    title: "Airport Moksha Event",
    subtitle: "Kempegowda International Airport Terminal 2",
    description:
      "Live event film produced at Kempegowda International Airport Terminal 2 in Bengaluru for the Moksha celebration.",
    image: "/events-gallery/airport.jpg",
    aspect: "aspect-[16/10]",
    previewSrc: "/videos/events/airport-preview.mp4",
    videoSrc: "/videos/events/airport.mp4",
    driveUrl:
      "https://drive.google.com/file/d/11bVy8usPXsGPBJ-CH9yHo4V5lb8eCqzS/preview",
  },
  {
    id: 6,
    number: "06",
    heading: "Caterpillar",
    title: "Caterpillar",
    subtitle: "A Century of Industrial Excellence · 100 Years",
    description:
      "Centennial celebration and industrial milestone film for Caterpillar marking 100 years of excellence.",
    image: "/events-gallery/cat.jpg",
    aspect: "aspect-[16/10]",
    previewSrc: "/videos/events/cat-preview.mp4",
    videoSrc: "/videos/events/cat.mp4",
    driveUrl:
      "https://drive.google.com/file/d/18Cn5G-RgBswF07iWfBxTLPDpFe103xyc/preview",
  },
];
