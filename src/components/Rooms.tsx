import { config, formatPrice } from "@/config/resort";
import { useBooking } from "@/context/booking";
import { Reveal } from "@/components/Reveal";

export function Rooms() {
  const { open } = useBooking();

  return (
    <section id="rooms" className="bg-sand/40 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <Reveal as="p" className="eyebrow text-wood">
            The Villas
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-5 font-serif text-4xl text-foreground sm:text-5xl">
            Rooms shaped by the shoreline
          </Reveal>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {config.rooms.map((room, i) => (
            <Reveal key={room.id} delay={i * 120} className="group flex flex-col">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-4 py-1.5 text-xs uppercase tracking-[0.16em] text-foreground backdrop-blur">
                  Sleeps {room.capacity}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl text-foreground">{room.name}</h3>
              <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-muted-foreground">
                {room.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {room.features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-border px-3 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
                <div>
                  <span className="font-serif text-2xl text-foreground">
                    {formatPrice(room.pricePerNight)}
                  </span>
                  <span className="text-sm text-muted-foreground"> / night</span>
                </div>
                <button
                  onClick={() => open({ roomId: room.id })}
                  className="text-xs uppercase tracking-[0.18em] text-wood transition-opacity hover:opacity-60"
                >
                  Book this room →
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
