import { config } from "@/config/resort";
import { Reveal } from "@/components/Reveal";

export function Intro() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28 text-center sm:py-36">
      <Reveal as="p" className="eyebrow text-wood">
        {config.intro.eyebrow}
      </Reveal>
      <Reveal as="h2" delay={80} className="mt-6 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
        {config.intro.heading}
      </Reveal>
      <Reveal as="p" delay={160} className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">
        {config.intro.body}
      </Reveal>
      <Reveal delay={240} className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {config.amenities.map((a) => (
          <span key={a} className="text-sm uppercase tracking-[0.16em] text-muted-foreground">
            {a}
          </span>
        ))}
      </Reveal>
    </section>
  );
}
