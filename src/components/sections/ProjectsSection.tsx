import Image from "next/image";
import Link from "next/link";
import { homeMoreProjects, homeProjectPreviews } from "@/data/projects";
import { hackathons } from "@/data/hackathons";
import { projectsContent } from "@/data/content";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";

const [claw, hackathonPreview] = homeProjectPreviews;

const projectTitle = "display h-part decoration-1 underline-offset-[0.14em] group-hover:underline";

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-line pt-14 lg:pt-20">
      <div className="wrap">
        <div className="mb-8 flex items-baseline justify-between gap-6 lg:mb-12">
          <h2 className="display h-section">{projectsContent.title}</h2>
          <Link href={projectsContent.href} className="link inline-flex min-h-11 shrink-0 items-center">
            {projectsContent.viewAllLabel}
          </Link>
        </div>

        <div className="space-y-16 lg:space-y-24">
          <ClawProject />
          <HackathonProject />
        </div>
      </div>

      <div className="py-16 lg:py-24">
        <ProjectCarousel projects={homeMoreProjects} />
      </div>
    </section>
  );
}

function ClawProject() {
  return (
    <Link
      href={claw.href}
      className="group grid items-center gap-x-16 gap-y-6 lg:grid-cols-[2fr_3fr]"
    >
      <div className="max-lg:order-2">
        <h3 className={projectTitle}>{claw.title}</h3>
        <p className="mt-1 text-gold">{claw.resultLine}</p>
        <p className="mt-3 text-paper-muted">{claw.shortText}</p>
      </div>
      <div className="bay relative aspect-[3/2] overflow-hidden rounded-lg">
        <Image
          src="/images/projects/ssrt-claw/cutouts/v4-iso.webp"
          alt="CAD render of the rover claw, black body with two red fingers"
          fill
          sizes="(max-width: 1023px) 94vw, 720px"
          className="on-bay object-contain p-[4%]"
        />
      </div>
    </Link>
  );
}

const hackathonPhotos = [
  {
    src: "/images/projects/hackathons/team.png",
    alt: "The G-Hacks team holding their first-place certificates",
    position: "50% 57%",
  },
  {
    src: "/images/projects/hackathons/dashboard-presentation-closeup.jpg",
    alt: "Colby speaking into a microphone on stage at the IEEE Industry Hackathon",
    position: "50% 30%",
  },
];

function HackathonProject() {
  const order = ["geohacks-2026", "ieee-industry-hackathon-2026", "cursor-2026"];
  const entries = order.flatMap((id) => hackathons.find((entry) => entry.id === id) ?? []);

  return (
    <Link
      href={hackathonPreview.href}
      className="group grid items-center gap-x-16 gap-y-6 lg:grid-cols-[3fr_2fr]"
    >
      <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-lg">
        {hackathonPhotos.map((photo) => (
          <div key={photo.src} className="relative aspect-[4/5] sm:aspect-square">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 1023px) 47vw, 360px"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
        ))}
      </div>
      <div>
        <h3 className={projectTitle}>{hackathonPreview.title}</h3>
        <ul className="rule-list mt-5">
          {entries.map((entry) => (
            <li key={entry.id} className="flex flex-wrap justify-between gap-x-6 py-2.5 first:pt-0">
              <span className="font-medium">{entry.name}</span>
              <span className="text-paper-muted">
                {entry.badge === "24-Hour Build" ? "24-hour build" : entry.badge}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
