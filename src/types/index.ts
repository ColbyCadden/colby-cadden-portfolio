export interface NavItem {
  label: string;
  href: string;
}

export type ProjectPreviewLayout =
  | "mechanical"
  | "vessel"
  | "hackathon"
  | "data";

export interface ProjectHomeFields {
  shortText: string;
  layout: ProjectPreviewLayout;
  secondaryImage?: string;
  /** Corner for the small image, bottom left by default */
  secondaryPosition?: "bottom-left" | "top-right";
  splitImage?: string;
  resultLine?: string;
}

/** Square card on the home page and the all projects page */
export interface ProjectCardContent {
  image: string;
  alt: string;
  /** One short line under the title */
  blurb: string;
  /** Use "contain" for charts, so labels are not cropped */
  objectFit?: "cover" | "contain";
  /** Part of the picture to keep in view when it is cropped, like "50% 30%" */
  position?: string;
  /** Put a CAD render with a white background on the light studio backdrop */
  backdrop?: "bay";
  /** Another photo sharing the card, shown first */
  secondImage?: string;
  secondAlt?: string;
  secondPosition?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  thumbnail: string;
  heroImage: string;
  featured: boolean;
  year: string;
  role: string;
  overview: string;
  highlights: string[];
  techStack: string[];
  images: string[];
  card: ProjectCardContent;
  home: ProjectHomeFields;
}

/** What the home page shows for a highlighted project */
export interface ProjectHomePreview {
  slug: string;
  title: string;
  shortText: string;
  href: string;
  resultLine?: string;
}

export type AchievementGroup = "awards" | "academics" | "certificates";

export interface Achievement {
  id: string;
  group: AchievementGroup;
  title: string;
  /** What it is, in one short line */
  about: string;
  /** Who gives it */
  from: string;
  date?: string;
  /** Square logo of the organization that gives it */
  logo: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  /** Live address, used for link previews and the sitemap */
  url: string;
  description: string;
  email: string;
  location: string;
  resumeUrl: string;
  /** Picture of the resume page, replace it whenever the PDF changes */
  resumePreviewImage: string;
  linkedinUrl: string;
  githubUrl: string;
  navItems: NavItem[];
}
