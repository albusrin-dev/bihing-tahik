import { config } from "@/config/resort";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const { contactInfo, location } = config;
  return (
    <section id="contact" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow text-wood">Find Us</p>
            <h2 className="mt-5 font-serif text-4xl text-foreground sm:text-5xl">
              Begin the conversation
            </h2>
            <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-muted-foreground">
              Our reservations team will help you plan every detail, from boat transfers to private
              dinners on the sand.
            </p>

            <dl className="mt-10 space-y-5 text-sm">
              <Detail label="Location" value={contactInfo.address} />
              <Detail label="Phone" value={contactInfo.phone} />
              <Detail label="Email" value={contactInfo.email} />
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${contactInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-wood px-6 py-3 text-xs uppercase tracking-[0.18em] text-wood-foreground transition-opacity hover:opacity-90"
              >
                Chat on WhatsApp
              </a>
              <a
                href={contactInfo.messenger}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-6 py-3 text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-muted"
              >
                Message us
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="overflow-hidden rounded-xl border border-border shadow-soft">
            <iframe
              title={`Map of ${location.label}`}
              src={location.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-6 border-b border-border pb-4">
      <dt className="eyebrow w-24 shrink-0 text-muted-foreground">{label}</dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}
