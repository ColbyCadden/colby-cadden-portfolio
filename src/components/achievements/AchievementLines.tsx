import { achievementGroups } from "@/components/achievements/groups";

/** Option 4. No logos: the names in the site's serif, with what each one is beside it. */
export function AchievementLines() {
  return (
    <div className="space-y-10 lg:space-y-14">
      {achievementGroups.map(({ id, title, items }) => (
        <section key={id}>
          <h4 className="mb-1 font-semibold text-paper-muted">{title}</h4>
          <ul className="rule-list">
            {items.map((item) => (
              <li
                key={item.id}
                className="grid items-baseline gap-x-8 gap-y-1.5 py-4 leading-snug lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_5rem] lg:py-5"
              >
                <h5 className="display text-[1.65rem] lg:text-[2rem]">{item.title}</h5>
                <p className="text-base">{item.about}</p>
                <p className="text-base text-paper-muted lg:text-right">{item.date}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
