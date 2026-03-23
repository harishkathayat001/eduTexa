import { IMAGES } from "@/lib/media";

export type HeroSlide = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    title: "Conduct Secure Examinations & Assessments at Scale",
    description:
      "Complete examination lifecycle — from delivery and AI proctoring to evaluation, operations, and result processing.",
    image: IMAGES.hero,
    imageAlt: "Candidates in a professional testing centre",
  },
  {
    title: "Government & recruitment exams with confidence",
    description:
      "High-security delivery, controlled authentication, and transparent results — built for public-sector scale and compliance.",
    image: IMAGES.heroSlide2,
    imageAlt: "Computer lab examination environment",
  },
  {
    title: "Campus & enterprise assessments, end to end",
    description:
      "From scheduling and delivery to on-screen marking and analytics — one platform for online, offline, and hybrid models.",
    image: IMAGES.heroSlide3,
    imageAlt: "Team collaboration in education technology",
  },
];
