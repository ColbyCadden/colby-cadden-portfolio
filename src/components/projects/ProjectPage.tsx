import { PageShell } from "@/components/layout/PageShell";
import { projectLayouts } from "@/components/projects/layouts";
import { WriteUp } from "@/components/projects/write-up/WriteUp";
import type { Story } from "@/types/story";

interface ProjectPageProps {
  story: Story;
  /** Position in the list of layouts */
  layout?: number;
}

export function ProjectPage({ story, layout = 0 }: ProjectPageProps) {
  const { Layout } = projectLayouts[layout];
  return (
    <PageShell>
      <article>
        <Layout story={story} />
        <WriteUp slug={story.slug} />
      </article>
    </PageShell>
  );
}
