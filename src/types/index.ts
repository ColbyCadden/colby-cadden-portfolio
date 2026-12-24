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

/** @deprecated Prefer Project.home, kept for ProjectPreview props */
export interface ProjectHomePreview {
  slug: string;
  title: string;
  shortText: string;
  href: string;
  thumbnail: string;
  layout: ProjectPreviewLayout;
  secondaryImage?: string;
  secondaryPosition?: "bottom-left" | "top-right";
  splitImage?: string;
  resultLine?: string;
}

export type AchievementIcon =
  | "graduation"
  | "medal"
  | "university"
  | "award"
  | "trophy"
  | "chart"
  | "star"
  | "languages"
  | "economics"
  | "leadership";

export interface Achievement {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  tier: "premier" | "standard";
  /** Logo of the organization, shown instead of the icon */
  logo?: string;
  /** Used until there is a logo */
  icon: AchievementIcon;
  proofImage?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  aspectRatio?: "square" | "portrait" | "landscape" | "wide";
}

export interface SiteConfig {
  name: string;
  title: string;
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
