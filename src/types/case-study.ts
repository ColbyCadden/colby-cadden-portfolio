export interface Picture {
  src: string;
  alt: string;
}

export interface ProjectHeroImage extends Picture {
  /**
   * "bay" puts a render with a white background on the light studio backdrop,
   * "dark" shows a dark chart whole, "frame" sets a screenshot on the light
   * backdrop. Leave it out for photos, which fill the space.
   */
  backdrop?: "bay" | "dark" | "frame";
  /** Part of a photo to keep in view, like "50% 30%" */
  position?: string;
}

export interface CaseStudyMeta {
  slug: string;
  title: string;
  subtitle: string;
  projectType: string;
  /** Big picture at the top of the page */
  hero: ProjectHeroImage;
  /** Plain sentence describing the tools and skills used */
  toolsSummary?: string;
  /** Extra lines shown below the subtitle */
  subtitleBullets?: string[];
}

export interface SpecItem {
  label: string;
  value: string;
}

export interface VersionEntry {
  id: string;
  version: string;
  title: string;
  date?: string;
  bullets: string[];
  gallery?: Picture[];
  spec?: SpecItem[];
}

export interface VisualAsset {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  /** Still shown before a video plays */
  poster?: string;
}

export interface TechnicalSectionContent {
  id: string;
  label: string;
  body?: string;
  bullets?: string[];
}

export interface LogbookContent {
  label: string;
  statusNote?: string;
}

export interface CaptionedImage extends Picture {
  id: string;
  caption: string;
}

export interface StorySection {
  id: string;
  title: string;
  intro?: string;
  /** Show each image caption under the photo */
  showCaptions?: boolean;
  /** Fewer, bigger pictures per row, for sketches and handwriting */
  largeImages?: boolean;
  /** Interactive figure above the pictures */
  interactive?: "ball-carriage";
  images: CaptionedImage[];
}

export interface DevelopmentVersion {
  id: string;
  label: string;
  title: string;
  summary: string;
  changes: string[];
  improvements: string[];
  issues: string[];
  lesson: string;
  images: Picture[];
}

export interface ProcessImageGroup {
  id: string;
  title: string;
  bullets?: string[];
  images: CaptionedImage[];
}

export interface ProcessBlock {
  id: string;
  title: string;
  intro?: string;
  bullets?: string[];
  /** Grouped image panels with shared bullet notes */
  imageGroups?: ProcessImageGroup[];
  images?: CaptionedImage[];
}

/** Text section with an optional chart, for data and analysis projects */
export interface AnalysisSectionContent extends TechnicalSectionContent {
  figure?: Picture & { caption: string };
}

export interface CaseStudyContent {
  meta: CaseStudyMeta;
  sections: TechnicalSectionContent[];
  /** Ordered text and chart sections */
  analysisSections?: AnalysisSectionContent[];
  versions: VersionEntry[];
  /** Line above the assembled to exploded slider. Leave it out to hide the slider. */
  explodedView?: string;
  v3Direction: {
    label: string;
    focus: string[];
  };
  visuals: VisualAsset[];
  logbook?: LogbookContent;
  overviewImages?: CaptionedImage[];
  storySections?: StorySection[];
  /** Show the build text just above this story section instead of above all of them */
  buildBeforeStory?: string;
  /** Interactive V1–V4 (or similar) development timeline */
  developmentVersions?: DevelopmentVersion[];
  /** Build + testing process blocks with optional images */
  processBlocks?: ProcessBlock[];
}
