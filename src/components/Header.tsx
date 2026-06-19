import { useEffect, useState } from "react";
import { config } from "@/config/resort";
import { useBooking } from "@/context/booking";

const links = [
  { label: "Stay", href: "#rooms" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 py-3 shadow-soft backdrop-blur-md"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex flex-col leading-none">
          <span
            className={`font-serif text-2xl tracking-wide transition-colors ${
              scrolled ? "text-foreground" : "text-ocean-foreground"
            }`}
          >
            {config.hotelName}
          </span>
          <span
            className={`mt-1 text-[0.6rem] uppercase tracking-[0.3em] transition-colors ${
              scrolled ? "text-muted-foreground" : "text-ocean-foreground/70"
            }`}
          >
            Tawi-Tawi
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-xs uppercase tracking-[0.18em] transition-colors hover:opacity-70 ${
                scrolled ? "text-foreground" : "text-ocean-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => open()}
            className="rounded-full bg-wood px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-wood-foreground transition-opacity hover:opacity-90"
          >
            Book
          </button>
        </nav>

        <button
          aria-label="Menu"
          onClick={() => setMenuOpen((o) => !o)}
          className={`md:hidden ${scrolled ? "text-foreground" : "text-ocean-foreground"}`}
        >
          <span className="block text-2xl">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="mt-3 border-t border-border bg-background/95 px-6 py-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm uppercase tracking-[0.18em] text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
