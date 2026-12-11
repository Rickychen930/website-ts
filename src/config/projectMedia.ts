import { WORK_FEATURES } from "@/data/home";

export interface Photo {
  readonly src: string;
  readonly alt: string;
}

const cover = (name: string): string => `/media/studio/cover-${name}.webp`;

/** One Unsplash photo per project that is not featured on the home page */
export const PROJECT_COVERS: Record<string, string> = {
  "project-7": "mark-ir",
  "project-4": "kabisa",
  "project-christina": "christina",
  "project-3": "bottani",
  "project-5": "reguards",
  "project-6": "phowto",
  "project-8": "lemot",
  "project-wa-garden": "wa-garden",
  "project-wa-event": "wa-event",
  "project-wa-electrician": "wa-electrician",
  "project-wa-dental": "wa-dental",
  "project-wa-cleaning": "wa-cleaning",
  "project-wa-bakery": "wa-bakery",
  "project-wa-bridal": "wa-bridal",
  "project-wa-fashion": "wa-fashion",
  "project-wa-photo": "wa-photo",
  "project-wa-acai": "wa-acai",
  "project-wa-homes": "wa-homes",
  "project-wa-flowline": "wa-flowline",
  "project-wa-cuore": "wa-cuore",
  "project-wa-makeup": "wa-makeup",
  "project-wa-kals": "wa-kals",
  "project-wa-wash": "wa-wash",
  "project-wa-kogarah-auto": "wa-auto",
};

export const PAGE_PHOTOS = {
  projects: {
    src: cover("hero-projects"),
    alt: "A small team working together on laptops",
  },
  notFound: {
    src: cover("hero-404"),
    alt: "A road disappearing into fog",
  },
} as const satisfies Record<string, Photo>;

/** Featured projects keep the same photo as on the home page */
export const photoForProject = (projectId: string, title = ""): Photo => {
  const featured = WORK_FEATURES.find(
    (w) =>
      w.projectId === projectId ||
      title.toLowerCase().startsWith(w.name.toLowerCase()),
  );
  if (featured) return { src: featured.image, alt: featured.alt };
  const own = PROJECT_COVERS[projectId];
  return own ? { src: cover(own), alt: title } : PAGE_PHOTOS.projects;
};
