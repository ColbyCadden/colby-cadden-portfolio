import { Fold } from "@/components/story/Fold";
import { caseStudySections } from "@/components/projects/write-up/caseStudySections";
import { hackathonSections } from "@/components/projects/write-up/hackathonSections";
import { getCaseStudy } from "@/data/case-studies/registry";

export interface WriteUpSection {
  id: string;
  title: string;
  intro?: string;
  content: React.ReactNode;
}

/** All the text, specs and photos of a project, folded away until someone wants them */
export function WriteUp({ slug }: { slug: string }) {
  const caseStudy = getCaseStudy(slug);
  const sections = caseStudy ? caseStudySections(caseStudy) : hackathonSections();

  return (
    <section id="write-up" className="wrap pt-14 pb-8 lg:pt-20 lg:pb-12">
      <h2 className="display h-part">Full write-up</h2>
      <p className="mt-2 text-paper-muted">Everything else, for anyone who wants the details.</p>
      <div className="mt-6 lg:mt-8">
        {sections.map(({ id, title, intro, content }) => (
          <Fold key={id} id={id} title={title} size="large">
            {intro && <p className="mb-6 max-w-[48rem] text-paper-muted">{intro}</p>}
            {content}
          </Fold>
        ))}
      </div>
    </section>
  );
}
