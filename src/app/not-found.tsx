import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = { title: "Page not found, Colby Cadden" };

export default function NotFound() {
  return (
    <PageShell>
      <div className="wrap py-24 lg:py-36">
        <h1 className="display h-section">This page doesn&rsquo;t exist</h1>
        <p className="mt-5">The link may be old, or the address has a typo.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="button border-paper bg-paper text-ground hover:bg-transparent hover:text-paper">
            See all projects
          </Link>
          <Link href="/" className="button border-line hover:border-paper hover:bg-paper hover:text-ground">
            Go to the home page
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
