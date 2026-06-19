import { createFileRoute } from "@tanstack/react-router";
import { config } from "@/config/resort";
import { BookingProvider } from "@/context/booking";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Rooms } from "@/components/Rooms";
import { Experiences } from "@/components/Experiences";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { Journey } from "@/components/Journey";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { BookingModal } from "@/components/BookingModal";

const description = `${config.hotelName} — ${config.heroSubtext} A hidden luxury beachfront resort in Bongao, Tawi-Tawi.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${config.hotelName} — Luxury Beachfront Resort in Tawi-Tawi` },
      { name: "description", content: description },
      { property: "og:title", content: `${config.hotelName} — ${config.heroHeadline}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Rooms />
        <Experiences />
        <Testimonials />
        <Gallery />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <BookingModal />
    </BookingProvider>
  );
}
