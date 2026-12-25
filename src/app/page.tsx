import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { aboutContent, heroContent } from "@/data/content";
import { siteConfig } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Tells search engines who the site is about */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}${heroContent.portrait}`,
  description: siteConfig.description,
  affiliation: { "@type": "CollegeOrUniversity", name: aboutContent.education[0].school },
  sameAs: [siteConfig.linkedinUrl, siteConfig.githubUrl],
};

export default function Home() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
    </PageShell>
  );
}
