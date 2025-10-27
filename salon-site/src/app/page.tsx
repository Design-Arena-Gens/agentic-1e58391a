"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuScissors,
  LuPalette,
  LuSparkles,
  LuLeaf,
} from "react-icons/lu";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaTiktok,
} from "react-icons/fa";

type ServiceItem = {
  name: string;
  description: string;
  price: string;
};

type ServiceCategory = {
  title: string;
  description: string;
  icon: IconType;
  items: ServiceItem[];
};

type Stylist = {
  name: string;
  title: string;
  bio: string;
  image: string;
};

type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const services: ServiceCategory[] = [
  {
    title: "Tailored Haircuts",
    description:
      "Precision cuts elevated with bespoke finishes for every texture and length.",
    icon: LuScissors,
    items: [
      {
        name: "Signature Cut & Finish",
        description: "Luxurious cleanse, cut, blowout, and detailing.",
        price: "$85",
      },
      {
        name: "Transformative Restyle",
        description: "Consultation-driven change with styling tutorial.",
        price: "$125",
      },
      {
        name: "Couture Fringe & Detail",
        description: "Refinement for bang, fringe, or face-framing layers.",
        price: "$35",
      },
    ],
  },
  {
    title: "Artful Color",
    description:
      "Radiant color work using ammonia-free formulas and tonal blending.",
    icon: LuPalette,
    items: [
      {
        name: "Luminous Balayage",
        description: "Hand-painted ribbons of light with glossing veil.",
        price: "$215",
      },
      {
        name: "Dimensional Highlights",
        description: "Foil or babylight placement with bond-building masque.",
        price: "$185",
      },
      {
        name: "Root Renewal",
        description: "Seamless retouch with shine-enhancing toner.",
        price: "$110",
      },
    ],
  },
  {
    title: "Signature Styling",
    description:
      "Editorial-inspired styling tailored to milestones and celebrations.",
    icon: LuSparkles,
    items: [
      {
        name: "Event Blowout",
        description: "Long-lasting volume with heat-styled finish.",
        price: "$75",
      },
      {
        name: "Romantic Upstyle",
        description: "Pinned perfection with accessory placement.",
        price: "$140",
      },
      {
        name: "Runway Waves",
        description: "Soft dimensional waves with luminous shine spray.",
        price: "$95",
      },
    ],
  },
  {
    title: "Restorative Treatments",
    description:
      "Spa-inspired rituals that repair, hydrate, and revive every strand.",
    icon: LuLeaf,
    items: [
      {
        name: "Gold Infusion Masque",
        description: "24k gold peptide masque with scalp massage.",
        price: "$65",
      },
      {
        name: "Botanical Gloss",
        description: "Plant-powered glaze for supple softness.",
        price: "$55",
      },
      {
        name: "Keratin Renewal",
        description: "Frizz-defying smoothing serum treatment.",
        price: "$240",
      },
    ],
  },
];

const stylists: Stylist[] = [
  {
    name: "Amelia Hart",
    title: "Creative Director",
    bio: "With 12 years of editorial experience, Amelia curates visionary, face-framing designs rooted in French cutting techniques.",
    image: "/stylist-amelia.jpg",
  },
  {
    name: "Luna Ortiz",
    title: "Color Alchemist",
    bio: "Luna specializes in sun-kissed blonding and custom copper palettes that illuminate every complexion.",
    image: "/stylist-luna.jpg",
  },
  {
    name: "Sienna Brooks",
    title: "Texture Specialist",
    bio: "Sienna’s artistry celebrates curls and coils through mindful shaping and moisture-rich treatments.",
    image: "/stylist-sienna.jpg",
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "My balayage has never looked softer. The team listened, guided me gently, and delivered a look I still receive compliments on months later.",
    name: "Elise M.",
    detail: "Balayage & Gloss Guest",
  },
  {
    quote:
      "From the herbal tea to the scalp massage, every touchpoint felt intentional. I left with hair that looked like liquid gold.",
    name: "Priya D.",
    detail: "Restorative Treatment Guest",
  },
  {
    quote:
      "They created a wedding style that stayed flawless through every dance. Graceful, romantic, and uniquely me.",
    name: "Harper L.",
    detail: "Bridal Styling Guest",
  },
];

const galleryImages = [
  {
    src: "/gallery-1.jpg",
    alt: "Soft dimensional blonde waves captured in salon lighting.",
  },
  {
    src: "/gallery-2.jpg",
    alt: "Brunette client with glossy layered haircut smiling.",
  },
  {
    src: "/gallery-3.jpg",
    alt: "Stylist creating intricate braid with gold accessories.",
  },
  {
    src: "/gallery-4.jpg",
    alt: "Salon interior with pink accents and mirrors.",
  },
  {
    src: "/gallery-5.jpg",
    alt: "Closeup of hair tools arranged neatly on marble tray.",
  },
  {
    src: "/gallery-6.jpg",
    alt: "Joyful client admiring fresh haircut in mirror.",
  },
];

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  stylist: "",
  date: "",
  time: "",
  notes: "",
};

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [formStatus, setFormStatus] = useState<"idle" | "success">("idle");

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("success");
    setFormData(initialFormState);
    setTimeout(() => {
      setFormStatus("idle");
    }, 4000);
  };

  const bookingServices = services.flatMap((category) =>
    category.items.map((item) => item.name),
  );

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,192,203,0.45),_transparent_58%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[580px] bg-gradient-to-b from-white/70 via-white/40 to-transparent" />

      <header className="sticky top-0 z-50 border-b border-white/40 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
          <Link
            href="#top"
            className="text-xl font-semibold uppercase tracking-[0.4em] text-[color:var(--foreground)]"
          >
            Lumière Salon
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-[color:var(--foreground)]/80 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-[color:var(--foreground)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="rounded-full bg-[color:var(--color-blush)] px-5 py-2 font-semibold text-[color:var(--foreground)] shadow-sm transition hover:bg-[color:var(--color-gold)]"
            >
              Book Now
            </Link>
          </nav>
          <button
            type="button"
            className="rounded-full bg-white/80 p-3 text-[color:var(--foreground)] shadow-sm transition hover:bg-white lg:hidden"
            aria-expanded={navOpen}
            aria-controls="mobile-menu"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span className="sr-only">Toggle navigation</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {navOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
        {navOpen && (
          <div
            id="mobile-menu"
            className="border-t border-white/40 bg-white/95 px-6 py-6 text-sm shadow-lg lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-medium text-[color:var(--foreground)]/80 transition hover:text-[color:var(--foreground)]"
                  onClick={() => setNavOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contact"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[color:var(--color-blush)] px-5 py-2 font-semibold text-[color:var(--foreground)] transition hover:bg-[color:var(--color-gold)]"
                onClick={() => setNavOpen(false)}
              >
                Reserve an Appointment
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <section className="relative px-6 pb-24 pt-28 sm:px-8 lg:pt-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex max-w-max items-center gap-2 rounded-full border border-[color:var(--color-blush)]/40 bg-white/80 px-4 py-2 text-xs font-semibold tracking-[0.25em] text-[color:var(--foreground)]/70 uppercase">
                Modern Hair Atelier
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-[color:var(--foreground)] sm:text-5xl lg:text-6xl">
                Feminine elegance crafted into every luminous strand.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[color:var(--foreground)]/75">
                Step into a sanctuary of artistry where thoughtful consultations,
                conscious ingredients, and couture techniques are the heart of
                every transformation.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[color:var(--color-blush)] via-[#f7d9e8] to-[color:var(--color-gold)] px-7 py-3 text-base font-semibold text-[color:var(--foreground)] shadow-[0_12px_30px_rgba(255,192,203,0.35)] transition hover:shadow-[0_16px_40px_rgba(255,192,203,0.45)]"
                >
                  Reserve Your Session
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-[color:var(--color-blush)]/60 px-7 py-3 text-base font-medium text-[color:var(--foreground)] transition hover:bg-white"
                >
                  Explore Services
                </Link>
              </div>
              <dl className="grid grid-cols-2 gap-6 sm:max-w-xl sm:grid-cols-4">
                {[
                  { value: "2.5K+", label: "Signature Looks" },
                  { value: "12", label: "Years Curating" },
                  { value: "98%", label: "Guest Happiness" },
                  { value: "4.9⭐", label: "Community Rated" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white/80 p-4 text-center shadow-[0_12px_30px_rgba(255,192,203,0.18)]"
                  >
                    <dt className="text-sm font-medium text-[color:var(--foreground)]/60">
                      {stat.label}
                    </dt>
                    <dd className="mt-2 text-xl font-semibold text-[color:var(--foreground)]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative">
              <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-[color:var(--color-blush)]/30 blur-2xl" />
              <div className="absolute -bottom-10 -right-8 h-40 w-40 rounded-[3rem] bg-[color:var(--color-gold)]/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-white/70 shadow-[0_30px_60px_rgba(44,27,46,0.12)]">
                <Image
                  src="/hero.jpg"
                  alt="Stylist sculpting effortless waves on a client."
                  width={900}
                  height={1100}
                  priority
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="relative scroll-mt-24 bg-white/85 px-6 py-24 sm:px-8"
        >
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 pb-12 text-center">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)] sm:text-4xl">
                Crafted Services for Every Chapter
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-[color:var(--foreground)]/70">
                Each visit begins with a thoughtful consultation, scalp analysis,
                and personalized ritual curated for your hair story.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {services.map((category) => (
                <article
                  key={category.title}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/95 p-10 shadow-[0_22px_55px_rgba(44,27,46,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_32px_70px_rgba(44,27,46,0.12)]"
                >
                  <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[color:var(--color-blush)]/15 blur-2xl transition duration-300 group-hover:bg-[color:var(--color-gold)]/25" />
                  <div className="relative flex items-start gap-5">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[color:var(--color-blush)]/40 bg-[color:var(--color-blush)]/25 text-[color:var(--color-gold)]">
                      <category.icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-2xl font-semibold text-[color:var(--foreground)]">
                        {category.title}
                      </h3>
                      <p className="mt-3 text-base text-[color:var(--foreground)]/70">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <ul className="relative mt-8 space-y-6">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="rounded-xl border border-[color:var(--color-mist)]/60 bg-white/80 p-5 transition hover:border-[color:var(--color-blush)]/60 hover:bg-white"
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-lg font-semibold text-[color:var(--foreground)]">
                              {item.name}
                            </p>
                            <p className="text-sm text-[color:var(--foreground)]/65">
                              {item.description}
                            </p>
                          </div>
                          <span className="text-base font-semibold text-[color:var(--color-gold)]">
                            {item.price}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="relative scroll-mt-24 px-6 py-24 sm:px-8"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-16 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)] sm:text-4xl">
                Rooted in artistry, guided by intention.
              </h2>
              <p className="text-lg leading-relaxed text-[color:var(--foreground)]/70">
                Lumière Salon is a haven for those seeking a refined, feminine
                aesthetic—where intuitively curated color palettes meet meticulous
                techniques. Our mission is to uplift through beauty rituals that
                nourish both scalp and spirit.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[color:var(--color-blush)]/50 bg-white/80 p-6 shadow-[0_16px_40px_rgba(255,192,203,0.18)]">
                  <h3 className="text-lg font-semibold text-[color:var(--foreground)]">
                    Conscious Ingredients
                  </h3>
                  <p className="mt-2 text-sm text-[color:var(--foreground)]/65">
                    We partner with sustainable brands to ensure clean, cruelty-free
                    formulas that protect hair integrity.
                  </p>
                </div>
                <div className="rounded-2xl border border-[color:var(--color-blush)]/50 bg-white/80 p-6 shadow-[0_16px_40px_rgba(255,192,203,0.18)]">
                  <h3 className="text-lg font-semibold text-[color:var(--foreground)]">
                    Stylist Education
                  </h3>
                  <p className="mt-2 text-sm text-[color:var(--foreground)]/65">
                    Our artists train quarterly in Paris and New York to stay ahead
                    of emerging techniques and trends.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-10">
              <h3 className="text-2xl font-semibold text-[color:var(--foreground)]">
                Meet the stylists behind the glow.
              </h3>
              <div className="grid gap-8 md:grid-cols-3 md:gap-6">
                {stylists.map((stylist) => (
                  <article
                    key={stylist.name}
                    className="flex flex-col items-center gap-4 rounded-[2rem] border border-white/60 bg-white/90 p-6 text-center shadow-[0_18px_40px_rgba(44,27,46,0.1)]"
                  >
                    <div className="relative w-full overflow-hidden rounded-[1.5rem]">
                      <Image
                        src={stylist.image}
                        alt={`${stylist.name}, ${stylist.title}`}
                        width={360}
                        height={420}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-[color:var(--foreground)]">
                        {stylist.name}
                      </h4>
                      <p className="text-sm font-medium uppercase tracking-[0.2em] text-[color:var(--foreground)]/60">
                        {stylist.title}
                      </p>
                      <p className="mt-3 text-sm text-[color:var(--foreground)]/70">
                        {stylist.bio}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="gallery"
          className="relative scroll-mt-24 bg-white/80 px-6 py-24 sm:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 pb-10 text-center">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)] sm:text-4xl">
                Gallery of Radiant Moments
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-[color:var(--foreground)]/70">
                A glimpse into the joyful transformations and luminous finishes
                captured inside our studio.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {galleryImages.map((image) => (
                <figure
                  key={image.src}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_20px_44px_rgba(44,27,46,0.08)] transition hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(44,27,46,0.12)]"
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="testimonials"
          className="relative scroll-mt-24 px-6 py-24 sm:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 pb-10 text-center">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)] sm:text-4xl">
                Stories from our luminous guests
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-[color:var(--foreground)]/70">
                We are honored to care for an inspiring community who trust us
                with their most meaningful milestones.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="flex h-full flex-col justify-between rounded-[2rem] border border-white/70 bg-white/95 p-8 text-left shadow-[0_18px_42px_rgba(44,27,46,0.08)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(44,27,46,0.12)]"
                >
                  <p className="text-base leading-relaxed text-[color:var(--foreground)]/80">
                    “{testimonial.quote}”
                  </p>
                  <footer className="mt-6">
                    <p className="text-lg font-semibold text-[color:var(--foreground)]">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-[color:var(--foreground)]/60">
                      {testimonial.detail}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative scroll-mt-24 bg-white/90 px-6 py-24 sm:px-8"
        >
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr,1.1fr]">
            <div className="space-y-8">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)] sm:text-4xl">
                Connect & book your luminous visit
              </h2>
              <p className="text-lg text-[color:var(--foreground)]/70">
                Reserve your appointment effortlessly online or contact our guest
                experience team—available Tuesday through Saturday.
              </p>
              <div className="space-y-5 text-[color:var(--foreground)]/80">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[color:var(--foreground)]/60">
                    Visit
                  </h3>
                  <p className="mt-2 text-base">
                    1284 Rosegold Avenue<br />
                    Los Angeles, CA 90036
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[color:var(--foreground)]/60">
                    Contact
                  </h3>
                  <p className="mt-2 flex flex-col gap-1">
                    <a
                      href="tel:+13235551234"
                      className="transition hover:text-[color:var(--foreground)]"
                    >
                      (323) 555-1234
                    </a>
                    <a
                      href="mailto:hello@lumieresalon.com"
                      className="transition hover:text-[color:var(--foreground)]"
                    >
                      hello@lumieresalon.com
                    </a>
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[color:var(--foreground)]/60">
                    Hours
                  </h3>
                  <p className="mt-2 text-base">
                    Tue – Thu: 10:00 AM – 7:00 PM<br />
                    Fri – Sat: 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-[2rem] border border-white/70 shadow-[0_20px_48px_rgba(44,27,46,0.1)]">
                <iframe
                  title="Lumière Salon on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.9061326780218!2d-118.35503102441273!3d34.08781031926677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bf1a8b0a2fe1%3A0xb94edeebe5233b33!2s1284%20N%20Fairfax%20Ave%2C%20Los%20Angeles%2C%20CA%2090046!5e0!3m2!1sen!2sus!4v1730010000000!5m2!1sen!2sus"
                  width="100%"
                  height="320"
                  loading="lazy"
                  style={{ border: 0 }}
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="rounded-[2.5rem] border border-white/70 bg-white/95 p-8 shadow-[0_25px_60px_rgba(44,27,46,0.1)]">
              <h3 className="text-2xl font-semibold text-[color:var(--foreground)]">
                Request an appointment
              </h3>
              <p className="mt-2 text-sm text-[color:var(--foreground)]/60">
                Share your preferences and our concierge will confirm within one
                business day.
              </p>
              <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                    Name
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                    Email
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                    Phone
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                    Preferred Stylist
                    <select
                      name="stylist"
                      value={formData.stylist}
                      onChange={handleChange}
                      className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                    >
                      <option value="">Surprise me</option>
                      {stylists.map((stylist) => (
                        <option key={stylist.name} value={stylist.name}>
                          {stylist.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                  Desired Service
                  <select
                    required
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                  >
                    <option value="">Select a service</option>
                    {bookingServices.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                    Preferred Date
                    <input
                      required
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                    Preferred Time
                    <input
                      required
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[color:var(--foreground)]/55">
                  Notes
                  <textarea
                    name="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Tell us about your hair goals, inspiration, or sensitivities."
                    className="rounded-2xl border border-[color:var(--color-mist)]/70 bg-white/80 px-4 py-3 text-sm font-normal text-[color:var(--foreground)] shadow-sm transition focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-blush)]/40"
                  />
                </label>
                <div className="flex flex-col gap-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[color:var(--color-blush)] via-[#f7d9e8] to-[color:var(--color-gold)] px-6 py-3 text-base font-semibold text-[color:var(--foreground)] shadow-[0_16px_42px_rgba(255,192,203,0.4)] transition hover:shadow-[0_22px_50px_rgba(255,192,203,0.45)]"
                  >
                    Request Booking
                  </button>
                  <span
                    className="text-xs text-[color:var(--foreground)]/50"
                    aria-live="polite"
                    role="status"
                  >
                    {formStatus === "success"
                      ? "Thank you! A stylist concierge will contact you shortly."
                      : "We respond within one business day to confirm availability."}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[color:var(--foreground)] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <Link
              href="#top"
              className="text-lg font-semibold uppercase tracking-[0.4em]"
            >
              Lumière Salon
            </Link>
            <p className="max-w-sm text-sm text-white/70">
              Where mindful artistry, modern elegance, and soul-nurturing care
              create glow-from-within confidence.
            </p>
          </div>
          <div className="flex flex-col gap-6 text-sm lg:flex-row lg:items-center">
            <nav className="flex flex-wrap items-center gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-[color:var(--color-blush)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3 text-lg">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[color:var(--color-blush)]/80"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[color:var(--color-blush)]/80"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://pinterest.com"
                aria-label="Pinterest"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[color:var(--color-blush)]/80"
              >
                <FaPinterestP />
              </a>
              <a
                href="https://tiktok.com"
                aria-label="TikTok"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[color:var(--color-blush)]/80"
              >
                <FaTiktok />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15 py-6 text-center text-xs text-white/55">
          © {new Date().getFullYear()} Lumière Salon. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
