import hero from "@/assets/hero.jpg";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";
import expSunset from "@/assets/exp-sunset.jpg";
import expCulture from "@/assets/exp-culture.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

/**
 * ──────────────────────────────────────────────────────────────
 *  CENTRAL RESORT CONFIG
 *  Everything on the site is driven from this single object.
 *  Swap the values (or the whole object) to re-skin for another
 *  resort client. No component changes required.
 * ──────────────────────────────────────────────────────────────
 */

export interface Room {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  capacity: number;
  features: string[];
  image: string;
}

export interface Experience {
  title: string;
  description: string;
  image?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  origin: string;
  rating: number;
}

export interface GalleryItem {
  src: string;
  caption: string;
  span?: boolean; // tall item in the masonry grid
}

export interface ResortConfig {
  hotelName: string;
  tagline: string;
  heroHeadline: string;
  heroSubtext: string;
  heroCta: string;
  heroImages: string[];
  intro: { eyebrow: string; heading: string; body: string };
  rooms: Room[];
  amenities: string[];
  experiences: Experience[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  bookingSettings: {
    basePrice: number;
    seasonalMultiplier: number;
    currency: string;
    currencySymbol: string;
    serviceFee: number;
  };
  gettingThere: { step: string; detail: string }[];
  contactInfo: {
    address: string;
    phone: string;
    email: string;
    whatsapp: string; // digits only, intl format
    messenger: string; // full url
  };
  location: { label: string; mapEmbedUrl: string };
}

export const config: ResortConfig = {
  hotelName: "Bihing Tahik",
  tagline: "Beachfront Sanctuary · Bongao, Tawi-Tawi",
  heroHeadline: "Where the Sea Meets Silence",
  heroSubtext:
    "A private escape in the southernmost edge of the Philippines.",
  heroCta: "Book Your Stay",
  heroImages: [hero, expSunset, room3],
  intro: {
    eyebrow: "A Hidden Luxury Destination",
    heading: "Stillness, kept by the sea",
    body: "Tucked along the quiet shores of Tawi-Tawi, Bihing Tahik is an unhurried retreat of warm wood, open air, and endless horizon. Fewer crowds than Bali, softer than El Nido — only the tide, the light, and you.",
  },
  rooms: [
    {
      id: "shore-villa",
      name: "Shoreline Villa",
      description:
        "Wake to glass walls full of ocean. A serene sanctuary of linen, light and timber, steps from the sand.",
      pricePerNight: 8500,
      capacity: 2,
      features: ["Ocean view", "King bed", "Private terrace", "Outdoor shower"],
      image: room1,
    },
    {
      id: "overwater-suite",
      name: "Overwater Suite",
      description:
        "Suspended above clear water on a private deck — sunsets that pour gold across the room.",
      pricePerNight: 14500,
      capacity: 2,
      features: ["Over the water", "Sun deck", "Direct sea access", "Soaking tub"],
      image: room2,
    },
    {
      id: "pool-residence",
      name: "Beachfront Pool Residence",
      description:
        "An open-plan residence with an infinity edge that dissolves into the sea. Space to disappear.",
      pricePerNight: 22000,
      capacity: 4,
      features: ["Private pool", "Two bedrooms", "Beachfront", "Butler service"],
      image: room3,
    },
  ],
  amenities: [
    "Beachfront infinity pool",
    "Open-air spa pavilion",
    "Farm & sea dining",
    "Sunset sailing",
    "Private boat transfers",
    "Yoga & wellness deck",
  ],
  experiences: [
    {
      title: "Sunset Viewing",
      description:
        "Each evening the sky turns to fire over the Sulu Sea. We simply make space for you to watch it.",
      image: expSunset,
    },
    {
      title: "Cultural Immersion",
      description:
        "Sail with Sama-Badjao mariners and learn the rhythms of the sea people who have called these waters home for centuries.",
      image: expCulture,
    },
    {
      title: "Beachfront Stillness",
      description:
        "Long mornings on warm sand. No schedule, no noise — only the slow choreography of the tide.",
    },
    {
      title: "Digital Detox",
      description:
        "Here, limited signal is a feature. Trade notifications for the sound of waves and the company of those beside you.",
    },
  ],
  testimonials: [
    {
      quote:
        "The most peaceful place I have ever stayed. We forgot what day it was — in the best way.",
      name: "Mara L.",
      origin: "Singapore",
      rating: 5,
    },
    {
      quote:
        "Bali a decade ago, before everyone found it. Quiet luxury that feels truly remote.",
      name: "Tom & Iris",
      origin: "Melbourne",
      rating: 5,
    },
    {
      quote:
        "Sailing at sunset with the Badjao was the most moving travel moment of my life.",
      name: "Daniel R.",
      origin: "Manila",
      rating: 4.5,
    },
  ],
  gallery: [
    { src: hero, caption: "The island at golden hour", span: true },
    { src: gallery2, caption: "Clear water, white sand" },
    { src: room2, caption: "Overwater suite at dusk" },
    { src: gallery1, caption: "Open-air spa pavilion", span: true },
    { src: expSunset, caption: "Sunsets over the Sulu Sea" },
    { src: gallery3, caption: "Tropical Filipino architecture" },
  ],
  bookingSettings: {
    basePrice: 8500,
    seasonalMultiplier: 1.15,
    currency: "PHP",
    currencySymbol: "₱",
    serviceFee: 1500,
  },
  gettingThere: [
    {
      step: "Fly to Tawi-Tawi",
      detail:
        "Daily flights connect Zamboanga to Sanga-Sanga Airport (TWT), the gateway to Bongao.",
    },
    {
      step: "Drive to the shore",
      detail:
        "A 25-minute private transfer through Bongao town brings you to our quiet stretch of coast.",
    },
    {
      step: "Cross to the resort",
      detail:
        "A short, scenic boat transfer delivers you to the island — arranged in advance for every guest.",
    },
  ],
  contactInfo: {
    address: "Bongao, Tawi-Tawi, Philippines",
    phone: "+63 917 000 0000",
    email: "stay@bihingtahik.com",
    whatsapp: "639170000000",
    messenger: "https://m.me/bihingtahik",
  },
  location: {
    label: "Bongao, Tawi-Tawi",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Bongao,Tawi-Tawi,Philippines&z=11&output=embed",
  },
};

export const formatPrice = (amount: number) =>
  `${config.bookingSettings.currencySymbol}${amount.toLocaleString("en-PH")}`;
