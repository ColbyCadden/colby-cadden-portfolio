import Image from "next/image";
import { achievementGroups } from "@/components/achievements/groups";
import { achievements } from "@/data/achievements";

/** Option 1. The biggest award on its own, everything else in short lists. */
export function AchievementSpotlight() {
  const [top] = achievements;
  const [awards, academics, certificates] = achievementGroups;

  return (
    <div>
      <section className="grid gap-x-9 gap-y-5 rounded-lg bg-raised p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center lg:p-9">
        <Image
          src={top.logo}
          alt=""
          width={144}
          height={144}
          className="h-20 w-20 sm:h-32 sm:w-32 lg:h-36 lg:w-36"
        />
        <div>
          <h4 className="display h-part">{top.title}</h4>
          <p className="mt-2.5 leading-snug lg:mt-3.5 lg:text-xl">{top.about}</p>
          <p className="mt-2 text-base text-paper-muted">
            {top.from}, {top.date}
          </p>
        </div>
      </section>

      <div className="mt-9 grid gap-x-14 gap-y-9 md:grid-cols-2 lg:mt-12">
        <Short title="More awards" items={awards.items.slice(1)} />
        <div className="space-y-9">
          <Short title={academics.title} items={academics.items} />
          <Short title={certificates.title} items={certificates.items} />
        </div>
      </div>
    </div>
  );
}

function Short({ title, items }: { title: string; items: typeof achievements }) {
  return (
    <section>
      <h4 className="border-b border-line pb-3 font-semibold text-gold">{title}</h4>
      <ul className="rule-list">
        {items.map((item) => (
          <li key={item.id} className="py-3 leading-snug">
            <h5 className="flex items-baseline justify-between gap-4 font-bold">
              {item.title}
              {item.date && (
                <span className="shrink-0 text-base font-normal text-paper-muted">{item.date}</span>
              )}
            </h5>
            <p className="mt-0.5 text-base text-paper-muted">{item.about}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
