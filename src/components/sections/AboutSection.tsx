import Image from "next/image";
import { aboutContent } from "@/data/content";
import { AboutBlock } from "@/components/sections/AboutBlock";
import { AchievementList } from "@/components/sections/AchievementList";
import { ResumeCard } from "@/components/ui/ResumeCard";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-line">
      <div className="wrap py-16 lg:py-24">
        <h2 className="display h-section">{aboutContent.headline}</h2>
        <div className="mt-6 grid gap-x-16 gap-y-4 text-xl leading-normal md:grid-cols-2 lg:text-[1.375rem]">
          <p>{aboutContent.subheadline}</p>
          {aboutContent.identity.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <AboutBlock title="Education">
          <ul className="grid gap-8 sm:grid-cols-2">
            {aboutContent.education.map((entry) => (
              <li key={entry.school} className="flex items-center gap-5">
                <span className="grid h-20 w-20 shrink-0 place-items-center bg-white p-2.5">
                  <Image
                    src={entry.logo}
                    alt=""
                    width={80}
                    height={80}
                    className="max-h-full w-full object-contain"
                  />
                </span>
                <div className="min-w-0 leading-snug">
                  <p className="font-bold">{entry.degree}</p>
                  <p className="mt-1 text-paper-muted">{entry.school}</p>
                  {entry.detail && <p className="text-paper-muted">{entry.detail}</p>}
                </div>
              </li>
            ))}
          </ul>
        </AboutBlock>

        <AboutBlock title="Achievements">
          <AchievementList />
        </AboutBlock>

        <div className="mt-14 border-t border-line pt-8 lg:mt-16 lg:pt-10">
          <h3 className="display h-part mb-6">Resume</h3>
          <ResumeCard />
        </div>

        <AboutBlock title="Experience">
          <ul className="rule-list">
            {aboutContent.experience.map((entry) => (
              <li
                key={entry.role}
                className="grid gap-x-8 gap-y-1 py-5 leading-snug first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_auto]"
              >
                <div>
                  <p className="text-xl font-bold">{entry.role}</p>
                  <p className="mt-1">{entry.place}</p>
                  {entry.detail && <p className="mt-2 text-paper-muted">{entry.detail}</p>}
                </div>
                <p className="text-paper-muted max-sm:order-first max-sm:text-base sm:pt-1">{entry.dates}</p>
              </li>
            ))}
          </ul>
        </AboutBlock>
      </div>
    </section>
  );
}
