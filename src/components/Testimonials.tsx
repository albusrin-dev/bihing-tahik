import { config } from "@/config/resort";
import { Reveal } from "@/components/Reveal";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-wood" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i + 1 <= Math.round(rating);
        return (
          <span key={i} className={filled ? "opacity-100" : "opacity-25"}>
            ★
          </span>
        );
      })}
    </div>
  );
}

export function Testimonials() {
  const avg =
    config.testimonials.reduce((s, t) => s + t.rating, 0) / config.testimonials.length;

  return (
    <section className="bg-ocean py-28 text-ocean-foreground sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal as="p" className="eyebrow text-ocean-foreground/60">
              Guest Voices
            </Reveal>
            <Reveal as="h2" delay={80} className="mt-5 max-w-md font-serif text-4xl sm:text-5xl">
              Loved by those who found us
            </Reveal>
          </div>
          <Reveal delay={120} className="flex items-center gap-3">
            <span className="font-serif text-5xl">{avg.toFixed(1)}</span>
            <div>
              <Stars rating={avg} />
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ocean-foreground/60">
                {config.testimonials.length} reviews
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {config.testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 120}
              className="flex flex-col rounded-xl border border-ocean-foreground/15 p-8"
            >
              <Stars rating={t.rating} />
              <p className="mt-5 flex-1 font-serif text-xl italic leading-relaxed text-ocean-foreground/90">
                “{t.quote}”
              </p>
              <p className="mt-6 text-sm uppercase tracking-[0.16em] text-ocean-foreground/70">
                {t.name} · {t.origin}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
