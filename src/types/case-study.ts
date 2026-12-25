export interface Picture {
  src: string;
  alt: string;
}

export interface CaseStudyMeta {
  slug: string;
  title: string;
  subtitle: string;
  projectType: string;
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
  v3Direction: {
    label: string;
    focus: string[];
  };
  logbook?: LogbookContent;
  overviewImages?: CaptionedImage[];
  storySections?: StorySection[];
  /** Interactive V1–V4 (or similar) development timeline */
  developmentVersions?: DevelopmentVersion[];
  /** Build + testing process blocks with optional images */
  processBlocks?: ProcessBlock[];
}
