import { config } from "@/config/resort";
import { useBooking } from "@/context/booking";
import heroImg from "@/assets/hero.jpg";

export function Hero() {
  const { checkIn, checkOut, guests, setField, open } = useBooking();

  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Aerial view of Bihing Tahik resort at golden hour"
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean/50 via-ocean/20 to-ocean/80" />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-ocean-foreground">
        <p
          className="eyebrow mb-6 text-ocean-foreground/80"
          style={{ animation: "var(--animate-fade-up)" }}
        >
          {config.tagline}
        </p>
        <h1
          className="max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.1s", animationFillMode: "both" }}
        >
          {config.heroHeadline}
        </h1>
        <p
          className="mt-6 max-w-xl text-base font-light text-ocean-foreground/85 sm:text-lg"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.25s", animationFillMode: "both" }}
        >
          {config.heroSubtext}
        </p>
        <button
          onClick={() => open()}
          className="mt-10 rounded-full bg-ocean-foreground px-10 py-4 text-xs uppercase tracking-[0.25em] text-ocean transition-transform duration-300 hover:scale-105"
          style={{ animation: "var(--animate-fade-up)", animationDelay: "0.4s", animationFillMode: "both" }}
        >
          {config.heroCta}
        </button>
      </div>

      {/* Sticky booking bar */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-6 sm:px-6 sm:pb-10">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 rounded-2xl border border-ocean-foreground/15 bg-background/90 p-4 shadow-lift backdrop-blur-md sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
          <BarField label="Check in">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setField("checkIn", e.target.value)}
              className="w-full bg-transparent text-sm text-foreground outline-none"
            />
          </BarField>
          <BarField label="Check out">
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setField("checkOut", e.target.value)}
              className="w-full bg-transparent text-sm text-foreground outline-none"
            />
          </BarField>
          <BarField label="Guests">
            <select
              value={guests}
              onChange={(e) => setField("guests", Number(e.target.value))}
              className="w-full bg-transparent text-sm text-foreground outline-none"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </BarField>
          <button
            onClick={() => open()}
            className="rounded-xl bg-wood px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-wood-foreground transition-opacity hover:opacity-90"
          >
            Check Availability
          </button>
        </div>
      </div>
    </section>
  );
}

function BarField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border px-4 py-2.5 sm:border-0 sm:border-r sm:rounded-none sm:last:border-0">
      <span className="eyebrow block text-[0.6rem] text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </div>
  );
}
