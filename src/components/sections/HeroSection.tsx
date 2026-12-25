import Image from "next/image";
import { heroContent } from "@/data/content";

export function HeroSection() {
  return (
    <section id="home" className="wrap pt-10 pb-14 lg:pt-20 lg:pb-20">
      <div className="flex items-center justify-between gap-6 lg:gap-16">
        <div className="min-w-0">
          <h1 className="display text-[clamp(3.25rem,9.4vw,8.5rem)] leading-[0.92]">
            {heroContent.name}
          </h1>
          <div className="mt-6 text-paper-muted lg:mt-9 lg:text-xl">
            <p>{heroContent.programs.join(" + ")}</p>
            <p>{heroContent.school}</p>
            <p className="mt-2 text-gold">{heroContent.distinction}</p>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-32 shrink-0 overflow-hidden rounded-lg sm:w-52 lg:w-[22rem]">
          <Image
            src={heroContent.portrait}
            alt="Portrait of Colby Cadden"
            fill
            preload
            sizes="(max-width: 639px) 130px, (max-width: 1023px) 208px, 352px"
            className="object-cover object-[50%_25%]"
          />
        </div>
      </div>
      <p className="mt-10 border-t border-line pt-8 lg:mt-16 lg:max-w-[48rem] lg:border-0 lg:pt-0 lg:text-[1.3125rem] lg:leading-relaxed">
        {heroContent.intro}
      </p>
    </section>
  );
}
