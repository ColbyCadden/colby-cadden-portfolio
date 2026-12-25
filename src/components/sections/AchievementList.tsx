import Image from "next/image";
import { achievements } from "@/data/achievements";
import type { AchievementGroup } from "@/types";

const groups: [AchievementGroup, string][] = [
  ["awards", "Scholarships and awards"],
  ["academics", "Academics"],
  ["certificates", "Certificates"],
];

/** Three groups in even rows: logo, what it is, who gave it and when */
export function AchievementList() {
  return (
    <div className="space-y-10 lg:space-y-12">
      {groups.map(([group, title]) => (
        <section key={group}>
          <h4 className="border-b border-line pb-3 font-semibold text-gold">{title}</h4>
          <ul className="rule-list">
            {achievements.filter((item) => item.group === group).map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 py-4 leading-snug md:grid-cols-[2.75rem_minmax(0,1fr)_15rem] md:gap-x-5"
              >
                <Image src={item.logo} alt="" width={44} height={44} className="h-11 w-11" />
                <div>
                  <h5 className="font-bold">{item.title}</h5>
                  <p className="mt-1 text-base">{item.about}</p>
                  <p className="mt-1 text-base text-paper-muted md:hidden">
                    {item.from}
                    {item.date && `, ${item.date}`}
                  </p>
                </div>
                <div className="text-right text-base text-paper-muted max-md:hidden">
                  <p>{item.from}</p>
                  {item.date && <p className="mt-1">{item.date}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
