import Image from "next/image";
import { achievements } from "@/data/achievements";

/** Option 3. Ten equal cards, so the logos do the talking. */
export function AchievementCards() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3 lg:grid-cols-5">
      {achievements.map((item) => (
        <li
          key={item.id}
          className="flex flex-col bg-ground p-4 leading-snug sm:p-5 md:last:col-span-3 lg:last:col-span-1"
        >
          <Image src={item.logo} alt="" width={56} height={56} className="h-12 w-12 lg:h-14 lg:w-14" />
          <h4 className="mt-4 text-base font-bold [overflow-wrap:anywhere] lg:text-[1.0625rem]">
            {item.title}
          </h4>
          <p className="mt-1.5 mb-4 text-[0.9375rem] leading-snug text-paper-muted">{item.about}</p>
          <p className="mt-auto text-[0.9375rem] text-gold">{item.date ?? item.from}</p>
        </li>
      ))}
    </ul>
  );
}
