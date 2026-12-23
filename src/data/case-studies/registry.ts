import type { CaseStudyContent } from "@/types/case-study";
import { roboticArmCaseStudy } from "@/data/case-studies/robotic-arm";
import { waterborneRescueVesselCaseStudy } from "@/data/case-studies/waterborne-rescue-vessel";
import { bearSprayQuickReleaseCaseStudy } from "@/data/case-studies/bear-spray-quick-release";
import { carOriginClassifierCaseStudy } from "@/data/case-studies/car-origin-classifier";
import { ssrtClawCaseStudy } from "@/data/case-studies/ssrt-claw";

const caseStudyRegistry: Record<string, CaseStudyContent> = {
  "ssrt-claw": ssrtClawCaseStudy,
  "robotic-arm": roboticArmCaseStudy,
  "bear-spray-quick-release": bearSprayQuickReleaseCaseStudy,
  "car-origin-classifier": carOriginClassifierCaseStudy,
  "waterborne-rescue-vessel": waterborneRescueVesselCaseStudy,
};

export function getCaseStudy(slug: string): CaseStudyContent | undefined {
  return caseStudyRegistry[slug];
}
