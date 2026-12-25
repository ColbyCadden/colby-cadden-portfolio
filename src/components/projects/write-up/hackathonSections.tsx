import { hackathons } from "@/data/hackathons";
import { Gallery } from "@/components/media/Gallery";
import { BulletList } from "@/components/projects/write-up/lists";
import type { WriteUpSection } from "@/components/projects/write-up/WriteUp";
import type { HackathonEntry } from "@/types/hackathon";

function Entry({ entry }: { entry: HackathonEntry }) {
  return (
    <div className="space-y-9">
      <div className="max-w-[48rem]">
        <h4 className="display h-part">{entry.projectName}</h4>
        <p className="mt-2 text-paper-muted">{entry.event}</p>
        <p className="mt-5">{entry.summary}</p>
        <p className="mt-5 font-bold">{entry.result}</p>
      </div>

      <Gallery images={entry.images ?? []} desktopRatio={4} />

      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <h5 className="mb-3 text-xl font-bold">Key contributions</h5>
          <BulletList items={entry.contributions} />
        </div>
        <div>
          <h5 className="mb-3 text-xl font-bold">Role</h5>
          <BulletList items={entry.role} />
        </div>
        <div>
          <h5 className="mb-3 text-xl font-bold">Technical focus</h5>
          <p>{entry.technicalSummary ?? entry.technicalFocus.join(", ")}</p>
        </div>
        <div className="space-y-3">
          <p>
            <span className="font-bold">Team: </span>
            {entry.team.join(", ")}
          </p>
          {entry.sponsors && <p className="text-paper-muted">{entry.sponsors}</p>}
        </div>
      </div>
    </div>
  );
}

export const hackathonSections = (): WriteUpSection[] =>
  hackathons.map((entry) => ({ id: entry.id, title: entry.name, content: <Entry entry={entry} /> }));
