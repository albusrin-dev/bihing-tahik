import { config } from "@/config/resort";
import { Reveal } from "@/components/Reveal";

export function Gallery() {
  return (
    <section id="gallery" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <Reveal as="p" className="eyebrow text-wood">
            Gallery
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-serif text-4xl text-foreground sm:text-5xl">
            A glimpse of the quiet
          </Reveal>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {config.gallery.map((item, i) => (
            <Reveal
              key={item.caption}
              delay={(i % 3) * 100}
              className="group relative mb-5 break-inside-avoid overflow-hidden rounded-xl"
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 ${
                  item.span ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ocean/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <p className="p-5 text-sm uppercase tracking-[0.16em] text-ocean-foreground">
                  {item.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
