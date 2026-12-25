import type { Picture } from "./case-study";

export interface Shot extends Picture {
  /** Short line under the picture and in the full screen view */
  caption?: string;
  /** Part of a photo to keep in view when it is cropped, like "50% 30%" */
  position?: string;
  /** "whole" never crops it. Renders on white and charts do this on their own. */
  fit?: "whole";
}

/** What a step shows. Every step has exactly one thing to look at. */
export type StepMedia =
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
  /** Short list drawn as a chain, for things with no picture */
  | { kind: "chain"; items: string[] }
  /** Drag through the versions */
  | { kind: "versions"; versions: StoryVersion[] };

export interface StoryVersion {
  label: string;
  date?: string;
  /** What changed, in a few words */
  line: string;
  shot: Shot;
}

export interface StoryStep {
  id: string;
  /** One to three words, for tabs and tiles */
  label: string;
  title: string;
  /** Two or three plain sentences. No jargon that is not explained. */
  text: string;
  media: StepMedia;
  /** Still picture that stands in for moving or empty media on a tile */
  still?: Shot;
  /** For people who want the numbers */
  detail?: string[];
}

export interface Story {
  slug: string;
  title: string;
  /** Team or course */
  context: string;
  /** What it is, in one sentence anyone understands */
  pitch: string;
  cover: Shot;
  facts: { label: string; value: string }[];
  steps: StoryStep[];
  /** Where it ended up, or what is next */
  outcome: { title: string; text: string };
}
