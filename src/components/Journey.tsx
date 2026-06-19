import { config } from "@/config/resort";
import { Reveal } from "@/components/Reveal";

export function Journey() {
  return (
    <section id="journey" className="bg-sand/40 py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 max-w-2xl">
          <Reveal as="p" className="eyebrow text-wood">
            How To Get There
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-serif text-4xl text-foreground sm:text-5xl">
            The journey is part of the escape
          </Reveal>
          <Reveal as="p" delay={140} className="mt-5 text-lg font-light text-muted-foreground">
            Remote by design. Reaching us takes intention — and that is exactly why so few have.
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {config.gettingThere.map((s, i) => (
            <Reveal key={s.step} delay={i * 120} className="bg-card p-8">
              <span className="font-serif text-5xl text-wood/30">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-2xl text-foreground">{s.step}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
                {s.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
