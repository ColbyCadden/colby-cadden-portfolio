import type { Project } from "@/types";
import type { HackathonEntry } from "@/types/hackathon";
import { hackathons } from "@/data/hackathons";
import { PageShell } from "@/components/layout/PageShell";
import { Gallery } from "@/components/media/Gallery";
import { ProjectHero } from "@/components/projects/case-study/ProjectHero";
import { BulletList } from "@/components/projects/case-study/ProjectSection";
import { FirstPlaceMedal } from "@/components/ui/FirstPlaceMedal";
import { SecondPlaceMedal } from "@/components/ui/SecondPlaceMedal";

function HackathonSection({ entry }: { entry: HackathonEntry }) {
  const Medal =
    entry.badgeVariant === "award"
      ? FirstPlaceMedal
      : entry.badgeVariant === "runner-up"
        ? SecondPlaceMedal
        : null;

  return (
    <section id={entry.id} className="wrap pb-14 lg:pb-20">
      <div className="grid border-t border-line pt-14 lg:pt-20 gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="leading-snug">
          <div className="flex items-start gap-4">
            {Medal && (
              <div className="shrink-0" title={entry.badge}>
                <Medal size="lg" />
                <span className="sr-only">{entry.badge}</span>
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold">{entry.name}</h2>
              <p className="mt-1 text-paper-muted">{entry.event}</p>
            </div>
          </div>
          <p className="mt-5 text-base">
            <span className="font-bold">Team: </span>
            {entry.team.join(", ")}
          </p>
          {entry.sponsors && (
            <p className="mt-3 text-base text-paper-muted">{entry.sponsors}</p>
          )}
        </div>

        <div>
          <h3 className="display h-part">{entry.projectName}</h3>
          <p className="mt-5">{entry.summary}</p>
          <p className="mt-5 border-t border-line pt-4 text-xl leading-snug font-bold">
            {entry.result}
          </p>
        </div>
      </div>

      {entry.images && entry.images.length > 0 && (
        <Gallery
          images={entry.images}
          desktopRatio={4}
          className="mt-10 lg:mt-12"
        />
      )}

      <div className="mt-10 grid gap-x-14 gap-y-9 lg:mt-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <h4 className="mb-3 text-xl font-bold">Key contributions</h4>
          <BulletList items={entry.contributions} />
        </div>
        <div className="space-y-9">
          <div>
            <h4 className="mb-3 text-xl font-bold">Role</h4>
            <BulletList items={entry.role} />
          </div>
        </div>
        <div className="lg:col-span-2">
          <h4 className="mb-3 text-xl font-bold">Technical focus</h4>
          <p>{entry.technicalSummary ?? entry.technicalFocus.join(", ")}</p>
        </div>
      </div>
    </section>
  );
}

export function HackathonsProjectPage({ project }: { project: Project }) {
  return (
    <PageShell>
      <article>
        <ProjectHero
          title={project.title}
          image={{
            src: "/images/projects/hackathons/team-second-place.jpg",
            alt: "The CityLink team on stage after placing second at the IEEE Industry Hackathon",
          }}
        >
          <ul className="rule-list">
            {hackathons.map((entry) => (
              <li key={entry.id} className="py-3.5 leading-snug first:pt-0 last:pb-0">
                <p className="text-xl font-bold">{entry.name}</p>
                <p className="mt-0.5 text-paper-muted">
                  {entry.badgeVariant === "build" ? "24-hour build" : entry.badge}, {entry.projectName}
                </p>
              </li>
            ))}
          </ul>
        </ProjectHero>

        <div className="pt-10 lg:pt-14">
          {hackathons.map((entry) => (
            <HackathonSection key={entry.id} entry={entry} />
          ))}
        </div>
      </article>
    </PageShell>
  );
}
