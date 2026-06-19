import { config } from "@/config/resort";

export function Footer() {
  return (
    <footer className="bg-ocean py-16 text-ocean-foreground">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-ocean-foreground/15 pb-10 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-3xl">{config.hotelName}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-ocean-foreground/60">
              {config.tagline}
            </p>
          </div>
          <p className="max-w-xs text-sm font-light text-ocean-foreground/70">
            {config.heroSubtext}
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-2 text-xs uppercase tracking-[0.16em] text-ocean-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {config.hotelName}. All rights reserved.</span>
          <span>Best price guaranteed · Book direct</span>
        </div>
      </div>
    </footer>
  );
}
