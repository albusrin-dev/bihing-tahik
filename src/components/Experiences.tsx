import { config } from "@/config/resort";
import { Reveal } from "@/components/Reveal";

export function Experiences() {
  const featured = config.experiences.filter((e) => e.image);
  const quiet = config.experiences.filter((e) => !e.image);

  return (
    <section id="experiences" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <Reveal as="p" className="eyebrow text-wood">
            The Experience
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-serif text-4xl text-foreground sm:text-5xl">
            Days measured by the tide
          </Reveal>
        </div>

        <div className="space-y-24">
          {featured.map((exp, i) => (
            <Reveal
              key={exp.title}
              className={`grid items-center gap-10 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>figure]:order-2" : ""
              }`}
            >
              <figure className="overflow-hidden rounded-xl">
                <img
                  src={exp.image}
                  alt={exp.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[5/4] w-full object-cover"
                />
              </figure>
              <div className="max-w-md">
                <span className="font-serif text-5xl text-wood/30">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-3xl text-foreground">{exp.title}</h3>
                <p className="mt-4 text-base font-light leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {quiet.length > 0 && (
          <div className="mt-24 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {quiet.map((exp, i) => (
              <Reveal key={exp.title} delay={i * 100} className="bg-card p-10">
                <h3 className="font-serif text-2xl text-foreground">{exp.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
