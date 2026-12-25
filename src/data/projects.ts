import type { Project, ProjectHomePreview } from "@/types";

export const projects: Project[] = [
  {
    slug: "ssrt-claw",
    title: "Space Rover End Effector",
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
      image: "/images/projects/ssrt-claw/cutouts/v4-iso.webp",
      alt: "CAD render of the rover claw with two red fingers on a lead screw",
      backdrop: "bay",
      blurb: "Linear rail and mitre gearbox claw for our school's rover.",
    },
    home: {
      shortText:
        "A linear rail system and mitre gearbox end effector for our school's Space Rover Team. We're preparing for the Canadian International Rover Challenge in 2027.",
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
      "In-progress robotic arm prototype focused on end-effector accuracy, torque limits, and mechanical iteration across V1–V4 builds.",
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
      backdrop: "bay",
      objectFit: "cover",
      position: "78% 50%",
      blurb: "3D printed arm with a sensor-triggered gripper.",
    },
    home: {
      shortText:
        "In-progress robotic arm prototype focused on end-effector accuracy, torque limits, and mechanical iteration.",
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
      blurb: "Remote-controlled boat with two hulls, tested in a pool.",
    },
    home: {
      shortText:
        "Remote-controlled rescue vessel prototype designed for obstacle navigation, payload transport, buoyancy, and maneuverability.",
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
      "Three hackathons from 2026: first place at GeoHacks, second place at the IEEE Industry Hackathon, and PrepDeck, a meal-planning app built at the Cursor hackathon.",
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
      image: "/images/projects/hackathons/dashboard-presentation-closeup.jpg",
      alt: "Speaking into a microphone on stage at the IEEE Industry Hackathon",
      position: "50% 30%",
      secondImage: "/images/projects/hackathons/team.png",
      secondAlt: "The G-Hacks team holding their first-place certificates",
      secondPosition: "50% 57%",
      blurb: "First place at GeoHacks, second at the IEEE Industry Hackathon.",
    },
    home: {
      shortText:
        "IEEE Industry Hackathon 2026 · GeoHacks 2026 · Cursor 2026 Hackathon",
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
      image: "/images/projects/car-origin-classifier/pairplot.png",
      alt: "Pairplot of car fuel efficiency, horsepower, weight, and acceleration, coloured by origin",
      blurb: "Predicts where a car is from using four of its specs.",
      objectFit: "contain",
    },
    home: {
      shortText:
        "Machine learning model that predicts whether a car is American, European, or Japanese from four specifications, with 71.4% accuracy on unseen cars.",
      resultLine: "ENDG 319 Team Research Project",
      layout: "data",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function toHomePreview(project: Project): ProjectHomePreview {
  return {
    slug: project.slug,
    title: project.title,
    shortText: project.home.shortText,
    href: `/projects/${project.slug}`,
    resultLine: project.home.resultLine,
  };
}

/** Large previews on the home page, in order */
const highlightedSlugs = ["ssrt-claw", "hackathons"];

/** Scrolling row on the home page */
const moreSlugs = [
  "robotic-arm",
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
