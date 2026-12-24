import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "schulich-leader",
    title: "Schulich Leader Scholarship",
    subtitle: "Schulich Foundation · University of Calgary · Jun 2025",
    description:
      "Canada's largest undergraduate STEM scholarship ($120,000), recognizing academic excellence, entrepreneurship, and leadership.",
    tier: "premier",
    icon: "graduation",
  },
  {
    id: "governor-general",
    title: "Governor General's Academic Medal",
    subtitle: "Governor General of Canada · Jun 2025",
    description:
      "Awarded to the student graduating with the highest academic average in their high school.",
    tier: "premier",
    icon: "medal",
  },
  {
    id: "presidents-admission",
    title: "President's Admission Scholarship",
    subtitle: "University of Calgary · Jan 2025",
    description: "Awarded to incoming students with a 95%+ admission average.",
    tier: "premier",
    logo: "/images/education/ucalgary-logo.png",
    icon: "university",
  },
  {
    id: "bc-district-authority",
    title: "BC District/Authority Award",
    subtitle: "School District No. 83 · May 2025",
    description:
      "Recognizes graduating students for excellence in a chosen area of study or service to the community.",
    tier: "premier",
    icon: "award",
  },
  {
    id: "bc-achievement",
    title: "BC Achievement Scholarship",
    subtitle: "BC Ministry of Education · Apr 2025",
    description:
      "Awarded to top-performing BC secondary graduates based on their graduation results.",
    tier: "premier",
    icon: "trophy",
  },
  {
    id: "gpa-4",
    title: "4.0 GPA",
    subtitle: "University of Calgary",
    description:
      "Cumulative GPA in the dual Mechanical Engineering and Finance program.",
    tier: "standard",
    logo: "/images/education/ucalgary-logo.png",
    icon: "chart",
  },
  {
    id: "deans-list",
    title: "Dean's List",
    subtitle: "University of Calgary · Sep 2026",
    description: "Recognized for academic excellence in the 2025-26 academic year.",
    tier: "standard",
    logo: "/images/education/ucalgary-logo.png",
    icon: "star",
  },
  {
    id: "delf-b2",
    title: "DELF B2",
    subtitle: "French language proficiency",
    description:
      "Internationally recognized French certification at the independent-user level.",
    tier: "standard",
    icon: "languages",
  },
  {
    id: "economic-leadership",
    title: "Economic Fundamentals for Leadership",
    subtitle: "Fraser Institute",
    description:
      "Program on market economics and public policy for student leaders.",
    tier: "standard",
    icon: "economics",
  },
  {
    id: "engineering-leadership",
    title: "Engineering Leadership Certificate",
    subtitle: "Schulich School of Engineering · Tier 1",
    description:
      "Schulich program focused on teamwork, communication, and leading engineering projects.",
    tier: "standard",
    logo: "/images/education/ucalgary-logo.png",
    icon: "leadership",
  },
];
