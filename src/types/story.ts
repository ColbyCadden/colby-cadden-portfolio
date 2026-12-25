export interface Picture {
  src: string;
  alt: string;
  caption?: string;
}

export interface Shot extends Picture {
  /** A silent looping clip. src is then the still shown before it plays. */
  video?: string;
  /** Part of a photo to keep in view when it is cropped, like "50% 30%" */
  position?: string;
  /** "whole" never crops it. "fill" keeps a white screenshot from being treated as a render. */
  fit?: "whole" | "fill";
}

/** What opens under a "More" button */
export interface More {
  text?: string[];
  points?: string[];
  pictures?: Shot[];
}

export interface StoryVersion {
  label: string;
  /** What changed, in a few words */
  line: string;
  shot: Shot;
}

/** What a part shows. Every part has one thing to look at. */
export type StepMedia =
  /** One picture, or a few to swipe through */
  | { kind: "shots"; shots: Shot[]; tall?: boolean }
  | { kind: "video"; src: string; poster: string; alt: string }
  /** The claw coming apart */
  | { kind: "explode" }
  /** The see-through ball carriage */
  | { kind: "carriage" }
  /** Pick a car and watch the model vote */
  | { kind: "neighbours" }
  /** Urgent tickets covered, before and after */
  | { kind: "coverage" }
  /** Drag through the versions. */
  | { kind: "versions"; versions: StoryVersion[] };

export interface StoryStep {
  id: string;
  title: string;
  /** Two or three plain sentences, or a list of short paragraphs */
  text: string | string[];
  media: StepMedia;
  more?: More;
  /** Buttons beside "More", like the live app or its code */
  links?: { label: string; href: string }[];
  /** Extra pictures always in view, in a row under the rest */
  below?: Shot[];
}

export interface Story {
  slug: string;
  title: string;
  /** Team or course */
  context: string;
  /** One or two sentences: what it is and what it's for */
  intro: string;
  cover: Shot;
  /** The longer description, under the intro */
  more?: More;
  steps: StoryStep[];
  /** Where it ended up, or what is next */
  outcome?: { title: string; text: string };
}
