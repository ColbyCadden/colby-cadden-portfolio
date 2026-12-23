import type { Project, ProjectHomePreview } from "@/types";

export const projects: Project[] = [
  {
    slug: "ssrt-claw",
    title: "SSRT Rover Claw",
    tagline: "Robotic arm claw for a student-built rover",
    description:
      "Lead-screw claw for the Schulich Space Rover Team's 2026-27 robotic arm, designed in SolidWorks across four versions.",
    tags: ["SolidWorks", "3D Printing", "Robotics"],
    thumbnail: "/images/projects/ssrt-claw/v4-iso.jpg",
    heroImage: "/images/projects/ssrt-claw/v4-hero.jpg",
    featured: true,
    year: "2026–2027",
    role: "Claw design, CAD, prototyping",
    overview:
      "Claw for the Schulich Space Rover Team, with one fixed jaw and one moving jaw on a lead screw. V4 CAD is done and one finger is printed.",
    highlights: [
      "Four versions since October 2026",
      "3D printed rail and steel-ball carriage",
      "Swappable fingers on dovetail mounts",
    ],
    techStack: ["SolidWorks", "3D printing", "TPU", "NEMA 14 stepper", "Acme lead screw"],
    images: [
      "/images/projects/ssrt-claw/v4-hero.jpg",
      "/images/projects/ssrt-claw/v4-housing-open.jpg",
      "/images/projects/ssrt-claw/v2-exploded.jpg",
    ],
    card: {
      image: "/images/projects/ssrt-claw/v4-hero.jpg",
      alt: "CAD render of the rover claw with two red fingers on a lead screw",
      blurb: "Lead-screw claw for our rover's robotic arm.",
    },
    home: {
      shortText:
        "The claw for our rover's robotic arm. One jaw stays still, the other rides a lead screw on a rail I designed and 3D printed.",
      metadata: "SolidWorks · 3D Printing · Lead Screw · Stepper Motor",
      resultLine: "Schulich Space Rover Team",
      layout: "mechanical",
      secondaryImage: "/images/projects/ssrt-claw/v4-housing-open.jpg",
      secondaryPosition: "top-right",
    },
  },
  {
    slug: "robotic-arm",
    title: "Sensor-Activated Robotic Arm",
    tagline: "Iterative mechatronics prototyping",
    description:
      "In-progress robotic arm prototype focused on end-effector accuracy, torque limits, and mechanical iteration across V1–V3 builds.",
    tags: ["Robotics", "CAD", "Embedded"],
    thumbnail: "/images/projects/robotic-arm/gripper-v4-arm-iso.png",
    heroImage: "/images/projects/robotic-arm/gripper-v1-exploded-nano.png",
    featured: true,
    year: "2025–2026",
    role: "CAD designer, end-effector process, prototyping",
    overview:
      "Iterative mechatronics build using Fusion 360, PlatformIO, and ToF sensor input. V1 and V2 prototypes complete; V3 in active redesign.",
    highlights: [
      "V1 → V2 mechanical iteration",
      "Sensor-triggered end-effector control",
      "CAD → print → test → redesign loop",
    ],
    techStack: [
      "Fusion 360",
      "PlatformIO",
      "Arduino Nano",
      "VL6180X",
      "PLA printing",
    ],
    images: [
      "/images/projects/robotic-arm/gripper-v1-assembled-front.png",
      "/images/projects/robotic-arm/gripper-v1-exploded-nano.png",
      "/images/projects/robotic-arm/gripper-v1-iso-2.png",
    ],
    card: {
      image: "/images/projects/robotic-arm/gripper-v4-arm-iso.png",
      alt: "CAD render of the V4 robotic arm and gripper",
      blurb: "3D printed arm with a sensor-triggered gripper.",
    },
    home: {
      shortText:
        "In-progress robotic arm prototype focused on end-effector accuracy, torque limits, and mechanical iteration.",
      metadata:
        "Fusion 360 · PLA Prototypes · Servo Actuation · ToF Sensors",
      resultLine: "Personal Mechatronics Project",
      layout: "mechanical",
      secondaryImage: "/images/projects/robotic-arm/gripper-v1-assembled-front.png",
    },
  },
  {
    slug: "waterborne-rescue-vessel",
    title: "Waterborne Rescue Vessel",
    tagline: "Autonomous surface vehicle for emergency response",
    description:
      "Remote-controlled twin-hull rescue vessel built for ENGG 200, iterated through CAD, 3D printing, waterproofing, and pool testing.",
    tags: ["Fusion 360", "3D Printing", "Raspberry Pi Pico"],
    thumbnail: "/images/projects/waterborne-rescue-vessel/build-vessel-controller-top.png",
    heroImage: "/images/projects/waterborne-rescue-vessel/hero-pool-navigation.png",
    featured: true,
    year: "2025",
    role: "Hull/roof CAD, propulsion iteration, assembly, testing",
    overview:
      "Twin-hull rescue vessel prototype designed for payload stability, sealed electronics, and Bluetooth-controlled maneuvering in a test pool.",
    highlights: [
      "Twin-hull CAD through V8 print iterations",
      "Sealed electronics and motor compartments",
      "Pool testing with obstacle navigation",
    ],
    techStack: [
      "Fusion 360",
      "3D Printing",
      "Raspberry Pi Pico",
      "Bluetooth",
      "Servo actuation",
    ],
    images: [
      "/images/projects/waterborne-rescue-vessel/hero-pool-navigation.png",
      "/images/projects/waterborne-rescue-vessel/with-roof.png",
      "/images/projects/waterborne-rescue-vessel/top-view.png",
      "/images/projects/waterborne-rescue-vessel/gear-propulsion.png",
    ],
    card: {
      image: "/images/projects/waterborne-rescue-vessel/hero-pool-navigation.png",
      alt: "Twin-hull rescue vessel driving in a test pool",
      blurb: "Remote-controlled twin-hull boat, tested in a pool.",
    },
    home: {
      shortText:
        "Remote-controlled rescue vessel prototype designed for obstacle navigation, payload transport, buoyancy, and maneuverability.",
      metadata:
        "Fusion 360 · Raspberry Pi · Propeller Dynamics · Bluetooth Integration",
      resultLine: "ENGG 200 Design Project",
      layout: "vessel",
      secondaryImage:
        "/images/projects/waterborne-rescue-vessel/gear-propulsion.png",
    },
  },
  {
    slug: "bear-spray-quick-release",
    title: "Quick-Release Bear Spray Holder",
    tagline: "Fast-access shoulder-strap mount",
    description:
      "ENME 101 team mini-project: a dovetail quick-release mechanism for bear spray, modelled in SolidWorks and validated with a PLA prototype on backpack straps.",
    tags: ["SolidWorks", "3D Printing", "Mechanical Design"],
    thumbnail: "/images/projects/bear-spray-quick-release/prototype-dovetail-magnet.png",
    heroImage: "/images/projects/bear-spray-quick-release/prototype-worn-hero.png",
    featured: true,
    year: "2026",
    role: "Mechanical design, CAD, prototyping",
    overview:
      "Team mini-project solving slow bear-spray access on trails. Dovetail joint, Velcro mounting, and support-free PLA prints.",
    highlights: [
      "Dovetail one-motion release mechanism",
      "Universal shoulder-strap mounting with Velcro",
      "SolidWorks CAD → PLA prototype pipeline",
    ],
    techStack: ["SolidWorks", "PLA 3D Printing", "Velcro", "Magnets"],
    images: [
      "/images/projects/bear-spray-quick-release/cad-assembly-front.png",
      "/images/projects/bear-spray-quick-release/prototype-worn-hero.png",
      "/images/projects/bear-spray-quick-release/prototype-release-demo.png",
    ],
    card: {
      image: "/images/projects/bear-spray-quick-release/prototype-dovetail-magnet.png",
      alt: "Bear spray canister beside its 3D printed dovetail mount",
      blurb: "Quick-release mount for a backpack strap.",
    },
    home: {
      shortText:
        "Dovetail quick-release mount for bear spray. Designed for fast deployment from a backpack shoulder strap.",
      metadata:
        "SolidWorks · PLA Iterations · Velcro Mount",
      resultLine: "ENME 101 Team Mini-Project",
      layout: "mechanical",
      secondaryImage: "/images/projects/bear-spray-quick-release/cad-assembly-iso.png",
    },
  },
  {
    slug: "hackathons",
    title: "Hackathons",
    tagline: "Rapid prototyping under pressure",
    description:
      "Two 24-hour hackathon builds: a first-place GNSS accuracy project at GeoHacks 2026 and PrepDeck, an AI meal-planning app built at the Cursor 2026 Hackathon.",
    tags: ["Hackathon", "Full-Stack", "GNSS"],
    thumbnail: "/images/projects/hackathons/presenter-closeup.png",
    heroImage: "/images/projects/hackathons/team.png",
    featured: true,
    year: "2026",
    role: "Developer & team contributor",
    overview: "",
    highlights: [],
    techStack: [
      "Python",
      "GNSS",
      "Next.js",
      "TypeScript",
      "Gemini API",
      "Groq API",
    ],
    images: [
      "/images/projects/hackathons/team.png",
      "/images/projects/hackathons/certificate.png",
      "/images/projects/hackathons/geohacks-code.png",
    ],
    card: {
      image: "/images/projects/hackathons/team.png",
      alt: "Hackathon team holding certificates in front of a G-Hacks screen",
      blurb: "First place at GeoHacks, second at the IEEE Industry Hackathon.",
    },
    home: {
      shortText:
        "IEEE Industry Hackathon 2026 · GeoHacks 2026 · Cursor 2026 Hackathon",
      metadata:
        "API Integration · LLM Agents · Python · Data Organization · Full-Stack Development",
      layout: "hackathon",
      splitImage: "/images/projects/hackathons/team-tc-banner-fitted.jpg",
    },
  },
  {
    slug: "car-origin-classifier",
    title: "Machine Learning kNN Classifier",
    tagline: "Machine learning on vehicle specifications",
    description:
      "ENDG 319 team research project: a k-nearest neighbours model that predicts whether a car is American, European, or Japanese from its specifications.",
    tags: ["Python", "Machine Learning", "Statistics"],
    thumbnail: "/images/projects/car-origin-classifier/weight-vs-mpg.png",
    heroImage: "/images/projects/car-origin-classifier/weight-vs-mpg.png",
    featured: true,
    year: "2026",
    role: "Data analysis and model tuning",
    overview:
      "Four-person project covering data selection, exploratory analysis, model tuning, and evaluation on 392 cars.",
    highlights: [
      "71.4% accuracy on 98 unseen cars",
      "60 models compared across k and scaling method",
      "88% of American cars identified correctly",
    ],
    techStack: ["Python", "pandas", "scikit-learn", "Matplotlib", "seaborn", "Jupyter"],
    images: [
      "/images/projects/car-origin-classifier/pairplot.png",
      "/images/projects/car-origin-classifier/k-sweep.png",
      "/images/projects/car-origin-classifier/confusion-matrix.png",
    ],
    card: {
      image: "/images/projects/car-origin-classifier/confusion-matrix.png",
      alt: "Confusion matrix of predicted and actual car origins",
      blurb: "Predicts a car's origin from four specs, with 71.4% test accuracy.",
      objectFit: "contain",
    },
    home: {
      shortText:
        "Machine learning model that predicts whether a car is American, European, or Japanese from four specifications, with 71.4% accuracy on unseen cars.",
      metadata: "Python · scikit-learn · pandas · Data Visualization",
      resultLine: "ENDG 319 Team Research Project",
      layout: "data",
    },
  },
  {
    slug: "portfolio-rebuild",
    title: "Portfolio Website",
    tagline: "A custom portfolio built to present engineering, software, and leadership work",
    description:
      "A ground-up rebuild of this portfolio site with a premium dark aesthetic, modular project pages, and content-driven architecture.",
    tags: ["Next.js", "Design", "Frontend"],
    thumbnail: "/images/projects/portfolio-rebuild/thumbnail.svg",
    heroImage: "/images/projects/portfolio-rebuild/thumbnail.svg",
    featured: false,
    year: "2026",
    role: "Designer & Developer",
    textOnly: true,
    writeup:
      "Using Cursor IDE, I built this site with Next.js, TypeScript, Tailwind CSS, and Framer Motion, a modern stack chosen for fast performance, clean structure, and subtle motion. The goal was a portfolio that could grow with my work. I use this website to display engineering projects, skills progressions, and career story.",
    overview: "",
    highlights: [],
    architectureIntro:
      "Built as a fast, static engineering portfolio with reusable project templates.",
    specs: [
      {
        label: "Framework",
        value: "Next.js App Router with statically generated project pages",
      },
      {
        label: "Language",
        value:
          "TypeScript with typed project schemas, shared component props, and strict mode",
      },
      {
        label: "Styling",
        value: "Tailwind CSS v4 with custom color, typography, and surface tokens",
      },
      {
        label: "Motion",
        value: "Framer Motion with prefers-reduced-motion support",
      },
      {
        label: "Content Model",
        value:
          "Project content stored as typed data and rendered through reusable templates",
      },
      {
        label: "Routing",
        value: "One-page homepage plus dynamic /projects/[slug] case-study routes",
      },
      {
        label: "Deployment",
        value: "Vercel with GitHub-connected preview deployments",
      },
      {
        label: "Accessibility",
        value:
          "Keyboard-friendly navigation, semantic sections, reduced-motion support",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    stackSummary:
      "The site is written in TypeScript with Next.js, styled with Tailwind CSS, animated with Framer Motion, and deployed on Vercel.",
    images: [],
    card: {
      image: "/images/projects/portfolio-rebuild/home-square.png",
      alt: "Home page of this website",
      blurb: "This site, built with Next.js and TypeScript.",
    },
    home: {
      shortText:
        "A custom portfolio system built to present engineering, software, finance, and leadership work through interactive storytelling.",
      metadata:
        "Next.js · TypeScript · Tailwind · Framer Motion · Vercel",
      resultLine: "Personal Software Project",
      layout: "portfolio",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export interface ProjectNavLink {
  slug: string;
  title: string;
  href: string;
}

export function getProjectNavigation(slug: string): {
  previousProject?: ProjectNavLink;
  nextProject?: ProjectNavLink;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return {};

  const toLink = (project: Project): ProjectNavLink => ({
    slug: project.slug,
    title: project.title,
    href: `/projects/${project.slug}`,
  });

  return {
    previousProject: index > 0 ? toLink(projects[index - 1]) : undefined,
    nextProject:
      index < projects.length - 1 ? toLink(projects[index + 1]) : undefined,
  };
}

export function toHomePreview(project: Project): ProjectHomePreview {
  return {
    slug: project.slug,
    title: project.title,
    shortText: project.home.shortText,
    metadata: project.home.metadata,
    href: `/projects/${project.slug}`,
    thumbnail: project.thumbnail,
    layout: project.home.layout,
    secondaryImage: project.home.secondaryImage,
    secondaryPosition: project.home.secondaryPosition,
    splitImage: project.home.splitImage,
    resultLine: project.home.resultLine,
  };
}

/** Large previews on the home page, in order */
const highlightedSlugs = ["ssrt-claw", "hackathons", "robotic-arm"];

/** Row of three small square cards on the home page */
const moreSlugs = [
  "car-origin-classifier",
  "waterborne-rescue-vessel",
  "bear-spray-quick-release",
];

function pickProjects(slugs: string[]): Project[] {
  return slugs.flatMap((slug) => getProjectBySlug(slug) ?? []);
}

export const homeProjectPreviews: ProjectHomePreview[] =
  pickProjects(highlightedSlugs).map(toHomePreview);

export const homeMoreProjects: Project[] = pickProjects(moreSlugs);

/** Every project for the all projects page, home page picks first */
export const allProjects: Project[] = [
  ...pickProjects([...highlightedSlugs, ...moreSlugs]),
  ...projects.filter(
    ({ slug }) => !highlightedSlugs.includes(slug) && !moreSlugs.includes(slug),
  ),
];
