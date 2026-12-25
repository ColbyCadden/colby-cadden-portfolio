export interface NavItem {
  label: string;
  href: string;
}

export type ProjectPreviewLayout =
  | "mechanical"
  | "vessel"
  | "hackathon"
  | "data"
  | "portfolio";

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
  /** Plain sentence describing the tools used */
  stackSummary?: string;
  images: string[];
  card: ProjectCardContent;
  home: ProjectHomeFields;
  /** No hero or gallery images, for meta projects like this site */
  textOnly?: boolean;
  /** Short project narrative, portfolio rebuild page */
  writeup?: string;
  /** One-line context above architecture specs */
  architectureIntro?: string;
  specs?: { label: string; value: string }[];
}

/** What the home page shows for a highlighted project */
export interface ProjectHomePreview {
  slug: string;
  title: string;
  shortText: string;
  href: string;
  resultLine?: string;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  tier: "premier" | "standard";
  /** Square logo of the organization that gives it */
  logo: string;
  proofImage?: string;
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

export type { CaseStudyContent, CaseStudyMeta } from "./case-study";
