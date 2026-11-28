import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Expand,
  Mail,
  MapPin,
  Phone,
  Play,
  UserCheck,
} from "lucide-react";
import {
  galleryImages,
  galleryVideos,
  siteData,
  type MediaItem,
} from "../data/siteData";
import { initScrollAnimations } from "../animations/scrollAnimations";
import { useGsap } from "../hooks/useGsap";
import Hero from "../components/home/Hero";
import Container from "../components/common/Container";

interface HomeProps {
  onOpenMedia: (item: MediaItem, list?: MediaItem[]) => void;
}

const glimpseGallery = [
  galleryImages[0],
  galleryImages[44],
  galleryImages[24],
  galleryImages[39],
  galleryImages[5],
  galleryImages[1],
];

export default function Home({ onOpenMedia }: HomeProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = siteData.services[activeServiceIdx];

  useGsap((el) => {
    initScrollAnimations(el);
  }, pageRef);

  return (
    <div ref={pageRef}>
      {/* 1. HERO */}
      <Hero />

      {/* 2. GLIMPSE OF ABOUT PAGE (Stylish Animated Champagne Silk & Gold Waves) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF7F0] via-[#F2E9D8] to-[#FAF7F0] py-20 sm:py-28">
        {/* Clearly Visible Diagonal Gold Light Sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 30%, rgba(197, 155, 67, 0.22) 50%, transparent 70%)",
          }}
        />
        {/* Flowing Fine-Dining Gold Silk Curves */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          animate={{ x: [-36, 36, -36] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 h-full w-[110%] -left-[5%] text-[#C59B43]/45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M0 110 Q 360 30 720 120 T 1440 100" />
          <path d="M0 260 Q 400 350 780 240 T 1440 270" strokeOpacity="0.75" />
          <path d="M0 410 Q 340 320 740 420 T 1440 390" strokeOpacity="0.55" />
        </motion.svg>

        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Overlapping Architectural Frame (No Expand) */}
            <div className="relative pb-10 sm:pb-14 lg:col-span-6" data-animate="fade-up">
              {/* Primary Tall Luxury Frame */}
              <div className="relative w-[88%] overflow-hidden rounded-t-[3.5rem] rounded-b-2xl border border-[#C59B43]/50 bg-[#141210] shadow-2xl">
                <img
                  src="/images/pic1 (45).jpeg"
                  alt="Gold Mandala Backlit Buffet Setup"
                  loading="lazy"
                  className="aspect-[4/4.3] w-full object-cover contrast-[1.06] saturate-[1.14] brightness-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E2C57E]">
                    Luxury Decor &amp; Buffet Styling
                  </span>
                </div>
              </div>

              {/* Overlapping Inset Frame */}
              <div className="absolute right-0 bottom-0 w-[64%] overflow-hidden rounded-2xl border-2 border-[#C59B43]/60 bg-[#141210] shadow-2xl ring-6 ring-[#FAF7F0] sm:w-[58%]">
                <img
                  src="/images/pic1 (14).jpeg"
                  alt="Aayesh Caterer Illuminated Golden Salad Counter"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover contrast-[1.06] saturate-[1.12] brightness-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2C57E]">
                    Illuminated Golden Counters
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Editorial Storytelling & Luxury Highlights */}
            <div className="lg:col-span-6" data-animate="fade-up">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C59B43]/40 bg-white px-4 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#B91C1C]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#15803D]">
                  {siteData.company.since} • About Aayesh Caterer
                </span>
              </div>

              <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.1] text-[#1A1714] sm:text-5xl">
                {siteData.about.title}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#5C554C] sm:text-lg">
                {siteData.about.paragraphs[0]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C554C] sm:text-base">
                {siteData.about.paragraphs[1]}
              </p>

              {/* 3 Luxury Pillar Highlights */}
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {siteData.about.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-[#C59B43]/30 bg-white p-3.5 shadow-sm"
                  >
                    <h3 className="font-display text-base font-semibold text-[#1A1714]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#5C554C]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#C59B43]/25 pt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#14532D]"
                >
                  <span>Read Full About Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex items-center gap-2.5 rounded-full border border-[#C59B43]/35 bg-white px-4 py-2 text-xs text-[#5C554C]">
                  <UserCheck className="h-4 w-4 text-[#B91C1C]" />
                  <span>
                    Proprietor:{" "}
                    <strong className="text-[#1A1714]">{siteData.company.owner}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. GLIMPSE OF SERVICES PAGE (Interactive Luxury Stage + Visible Animated Gold Ambience) */}
      <section className="relative overflow-hidden bg-[#1D1814] py-20 text-white sm:py-28">
        {/* Visible Animated Gold Spotlight Sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 32%, rgba(226, 197, 126, 0.16) 50%, transparent 68%)",
          }}
        />
        {/* Flowing Gold Ribbon Waves */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          animate={{ x: [32, -32, 32] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 h-full w-[110%] -left-[5%] text-[#E2C57E]/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M0 90 Q 360 170 720 80 T 1440 120" />
          <path d="M0 240 Q 420 150 820 260 T 1440 220" strokeOpacity="0.7" />
          <path d="M0 410 Q 360 470 760 380 T 1440 420" strokeOpacity="0.5" />
        </motion.svg>
        {/* Rising Champagne / Candlelight Embers */}
        {[
          { left: "10%", delay: 0, duration: 7 },
          { left: "24%", delay: 1.5, duration: 8.5 },
          { left: "42%", delay: 0.8, duration: 6.5 },
          { left: "58%", delay: 2.2, duration: 9 },
          { left: "74%", delay: 1.1, duration: 7.5 },
          { left: "88%", delay: 2.8, duration: 8 },
        ].map((ember, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            initial={{ y: 260, opacity: 0 }}
            animate={{ y: -260, opacity: [0, 0.85, 0] }}
            transition={{
              duration: ember.duration,
              delay: ember.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ left: ember.left }}
            className="pointer-events-none absolute bottom-10 h-2 w-2 rounded-full bg-[#E2C57E] shadow-[0_0_12px_rgba(226,197,126,0.9)]"
          />
        ))}

        <Container className="relative z-10">
          <div
            data-animate="fade-up"
            className="mb-10 flex flex-col justify-between gap-6 border-b border-[#C59B43]/25 pb-8 sm:flex-row sm:items-end"
          >
            <div>
              <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#E2C57E]">
                <span className="h-px w-8 bg-[#E2C57E]" />
                <span>Our Signature Offerings</span>
              </div>
              <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
                Bespoke Catering Services
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#E7DFD1]/75 sm:text-base">
                Crafted for Kolkata weddings, traditional ceremonies, live culinary stations, and hygienic bulk meal hospitality.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#C59B43] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#141210] shadow-lg transition hover:bg-[#E2C57E]"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Interactive Service Selector Tabs */}
          <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {siteData.services.map((srv, idx) => {
              const isSelected = idx === activeServiceIdx;
              return (
                <button
                  key={srv.number}
                  type="button"
                  onClick={() => setActiveServiceIdx(idx)}
                  className={`relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#E2C57E] bg-[#2B231C] shadow-lg shadow-black/40"
                      : "border-white/10 bg-[#16120F]/80 hover:border-[#C59B43]/40 hover:bg-[#231D18]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-xl font-bold ${
                        isSelected ? "text-[#E2C57E]" : "text-white/45"
                      }`}
                    >
                      {srv.number}
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="service-active-dot"
                        className="h-2 w-2 rounded-full bg-[#4ADE80]"
                      />
                    )}
                  </div>
                  <h3 className="font-display mt-1.5 line-clamp-1 text-base font-semibold text-white sm:text-lg">
                    {srv.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[#E7DFD1]/65">
                    {srv.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Animated Featured Service Stage */}
          <AnimatePresence mode="wait">
            <motion.article
              key={activeService.number}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid items-center gap-8 overflow-hidden rounded-3xl border border-[#C59B43]/35 bg-[#15110E] p-4 shadow-2xl sm:p-6 lg:grid-cols-12 lg:p-8"
            >
              {/* Featured Image */}
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    id: `home-srv-${activeService.number}`,
                    type: "image",
                    src: activeService.image,
                    title: activeService.title,
                    category: "Luxury Buffets",
                  })
                }
                className="group relative overflow-hidden rounded-2xl border border-[#C59B43]/30 cursor-pointer text-left lg:col-span-6"
              >
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="aspect-[16/10] w-full object-cover contrast-[1.06] saturate-[1.12] brightness-[1.03] transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-[#E2C57E]/50 bg-black/75 px-3.5 py-1 text-xs font-bold tracking-widest text-[#E2C57E] backdrop-blur">
                  {activeService.number} • SIGNATURE SERVICE
                </span>
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition group-hover:bg-[#C59B43] group-hover:text-[#141210]">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              {/* Featured Details */}
              <div className="lg:col-span-6 lg:pl-4">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E2C57E]">
                  {activeService.subtitle}
                </span>
                <h3 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E7DFD1]/85 sm:text-base">
                  {activeService.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {activeService.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#E7DFD1]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#991B1B]"
                  >
                    <span>View All Service Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={siteData.contact.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#E2C57E] transition hover:bg-[#C59B43] hover:text-[#141210]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Book Now</span>
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </Container>
      </section>

      {/* 4. EXTRA SECTION — SIGNATURE CULINARY SPREAD (Luxury Editorial + Animated Saffron Silk) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F6F0E4] via-[#EFE4CF] to-[#F6F0E4] py-20 sm:py-28">
        {/* Unique Animated Warm Saffron & Gold Culinary Backdrop */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C59B43]/15 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-40%", "40%", "-40%"] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(110deg, transparent 34%, rgba(185, 28, 28, 0.06) 50%, transparent 66%)",
          }}
        />
        {/* Fully Visible Subtle Animated "TASTE WITH REST" Marquee Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 overflow-hidden select-none"
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex w-max gap-12 whitespace-nowrap"
          >
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="font-display text-5xl font-bold tracking-[0.22em] text-[#C59B43]/[0.14] uppercase sm:text-7xl"
              >
                Taste With Rest • Aayesh Caterer •
              </span>
            ))}
          </motion.div>
        </div>

        <Container className="relative z-10 pt-6">
          <div data-animate="fade-up" className="mb-12 text-center">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#B91C1C]">
              <span className="h-px w-8 bg-[#C59B43]" />
              Culinary Craftsmanship
              <span className="h-px w-8 bg-[#C59B43]" />
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#1A1714] sm:text-5xl lg:text-6xl">
              Signature Delicacies &amp; Live Stations
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5C554C] sm:text-base">
              Prepared fresh with whole spices and presented in decorated earthen clay pots or illuminated live counters. Click any dish to view full-screen.
            </p>
          </div>

          {/* Cohesive 3-Column Full-Bleed Luxury Dish Showcase */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteData.culinaryHighlights.map((dish, idx) => (
              <motion.button
                key={dish.id}
                type="button"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                onClick={() =>
                  onOpenMedia({
                    id: dish.id,
                    type: "image",
                    src: dish.image,
                    title: dish.name,
                    category: "Culinary Spread",
                  })
                }
                className="group relative aspect-[4/4.1] overflow-hidden rounded-3xl border border-[#C59B43]/45 bg-[#141210] text-left shadow-xl cursor-pointer"
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.12] transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15" />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#E2C57E]/55 bg-black/75 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2C57E] backdrop-blur-md">
                    0{idx + 1} • {dish.tag}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                    {dish.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#E7DFD1]/90 sm:text-sm">
                    {dish.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
          {/* Quick Menu & Combo Pricing Glimpse */}
          <div className="mt-10 rounded-3xl border border-[#C59B43]/40 bg-white/90 p-6 shadow-lg backdrop-blur-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#C59B43]/25 pb-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
                  Popular Starters, Combos &amp; Biriyani
                </span>
                <h3 className="font-display mt-1 text-2xl font-semibold text-[#1A1714] sm:text-3xl">
                  Signature Menu &amp; Pricing Highlights
                </h3>
              </div>
              <Link
                to="/services#menu-prices"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#B91C1C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#991B1B]"
              >
                <span>View Full Menu &amp; Prices</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Kolkata Bhetki Fish Fry", price: "₹120/-" },
                { name: "Fish Kabiraji", price: "₹100/-" },
                { name: "Basanti Pulao + Chicken Kasha", price: "₹100/-" },
                { name: "Mutton Biriyani (1 Day Advance)", price: "₹225/-" },
              ].map((m) => (
                <div
                  key={m.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#C59B43]/30 bg-[#FAF7F0] px-4 py-3"
                >
                  <span className="text-xs font-semibold text-[#1A1714] sm:text-sm">
                    {m.name}
                  </span>
                  <span className="shrink-0 font-display text-lg font-bold text-[#B91C1C]">
                    {m.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. GLIMPSE OF GALLERY PAGE (Asymmetric Luxury Bento + Cinema Reels) */}
      <section className="relative overflow-hidden bg-[#FAF7F0] py-20 sm:py-28">
        {/* Subtle Animated Gold Sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["45%", "-45%", "45%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(197, 155, 67, 0.14) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div
            data-animate="fade-up"
            className="mb-12 flex flex-col justify-between gap-6 border-l-4 border-[#B91C1C] pl-5 sm:flex-row sm:items-end"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#15803D]">
                Glimpse • Visual Portfolio
              </span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#1A1714] sm:text-5xl">
                Event Photos &amp; Cinema Reels
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#5C554C] sm:text-base">
                Real moments from our Kolkata wedding banquets, clay-pot feasts, and illuminated live stations. Click any tile to preview full-screen.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#B91C1C]/20 transition hover:bg-[#991B1B]"
            >
              <span>Open Full Gallery (57 Photos &amp; 8 Videos)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {/* Large Featured Photo (Left Half) */}
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => onOpenMedia(glimpseGallery[1], glimpseGallery)}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#C59B43]/45 bg-[#141210] text-left shadow-xl cursor-pointer sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:aspect-auto lg:min-h-[420px]"
            >
              <img
                src={glimpseGallery[1].src}
                alt={glimpseGallery[1].title}
                loading="lazy"
                className="h-full w-full object-cover contrast-[1.06] saturate-[1.12] transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-[#E2C57E]/55 bg-black/75 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2C57E] backdrop-blur">
                Featured Setup
              </span>
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  {glimpseGallery[1].title}
                </h3>
                <p className="mt-1 text-xs text-[#E2C57E]">
                  Click to view full-screen
                </p>
              </div>
            </motion.button>

            {/* Top-Right Photo 1 */}
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => onOpenMedia(glimpseGallery[0], glimpseGallery)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C59B43]/35 bg-[#141210] text-left shadow-md cursor-pointer lg:col-span-3"
            >
              <img
                src={glimpseGallery[0].src}
                alt={glimpseGallery[0].title}
                loading="lazy"
                className="h-full w-full object-cover contrast-[1.06] saturate-[1.12] transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <p className="font-display absolute inset-x-3 bottom-3 line-clamp-1 text-base font-semibold text-white">
                {glimpseGallery[0].title}
              </p>
            </motion.button>

            {/* Top-Right Photo 2 */}
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => onOpenMedia(glimpseGallery[2], glimpseGallery)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C59B43]/35 bg-[#141210] text-left shadow-md cursor-pointer lg:col-span-3"
            >
              <img
                src={glimpseGallery[2].src}
                alt={glimpseGallery[2].title}
                loading="lazy"
                className="h-full w-full object-cover contrast-[1.06] saturate-[1.12] transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <p className="font-display absolute inset-x-3 bottom-3 line-clamp-1 text-base font-semibold text-white">
                {glimpseGallery[2].title}
              </p>
            </motion.button>

            {/* Wide Cinema Reel 01 (Middle-Right) */}
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => onOpenMedia(galleryVideos[0], galleryVideos)}
              className="group relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#C59B43]/50 bg-[#141210] text-left shadow-xl cursor-pointer sm:col-span-2 lg:col-span-6 lg:aspect-auto lg:min-h-[210px]"
            >
              <img
                src={galleryVideos[0].poster}
                alt={galleryVideos[0].title}
                loading="lazy"
                className="h-full w-full object-cover opacity-80 contrast-[1.06] saturate-[1.1] transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2C57E]/75 bg-[#B91C1C]/95 text-white shadow-2xl transition duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                <div>
                  <span className="inline-block rounded bg-[#C59B43] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#141210]">
                    Cinema Reel 01
                  </span>
                  <p className="font-display mt-1 text-lg font-semibold text-white">
                    {galleryVideos[0].title}
                  </p>
                </div>
              </div>
            </motion.button>

            {/* Bottom Row: 3 Photos + Cinema Reel 02 */}
            {[glimpseGallery[3], glimpseGallery[4], glimpseGallery[5]].map(
              (img) => (
                <motion.button
                  key={img.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => onOpenMedia(img, glimpseGallery)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C59B43]/35 bg-[#141210] text-left shadow-md cursor-pointer lg:col-span-3"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="h-full w-full object-cover contrast-[1.06] saturate-[1.12] transition duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <p className="font-display absolute inset-x-3 bottom-3 line-clamp-1 text-base font-semibold text-white">
                    {img.title}
                  </p>
                </motion.button>
              )
            )}

            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => onOpenMedia(galleryVideos[1], galleryVideos)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C59B43]/50 bg-[#141210] text-left shadow-md cursor-pointer lg:col-span-3"
            >
              <img
                src={galleryVideos[1].poster}
                alt={galleryVideos[1].title}
                loading="lazy"
                className="h-full w-full object-cover opacity-80 contrast-[1.06] saturate-[1.1] transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2C57E]/75 bg-[#B91C1C]/95 text-white shadow-xl transition group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              <span className="absolute left-3 top-3 rounded bg-[#C59B43] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#141210]">
                Cinema Reel 02
              </span>
              <p className="font-display absolute inset-x-3 bottom-3 line-clamp-1 text-base font-semibold text-white">
                {galleryVideos[1].title}
              </p>
            </motion.button>
          </div>
        </Container>
      </section>

      {/* 6. EXTRA SECTION — THE TASTE WITH REST PROMISE (Custom Gold Medallions & Luxury Cards) */}
      <section className="relative overflow-hidden border-y border-[#C59B43]/30 bg-[#1B1612] py-20 text-white sm:py-24">
        {/* Subtle Animated Gold Glow */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-40%", "40%", "-40%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(226, 197, 126, 0.12) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div data-animate="fade-up" className="mb-12 text-center">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.26em] text-[#E2C57E]">
              <span className="h-px w-8 bg-[#C59B43]" />
              The Aayesh Promise
              <span className="h-px w-8 bg-[#C59B43]" />
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-5xl">
              Taste With Rest — Every Detail Handled
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Card 01: Personal Supervision */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-3xl border border-[#C59B43]/30 bg-gradient-to-b from-[#26201A] to-[#171310] p-7 shadow-xl transition hover:border-[#E2C57E]/70"
            >
              <div className="flex items-center justify-between">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#4ADE80]/35 bg-[#4ADE80]/10 shadow-inner">
                  {/* Custom Royal Cloche & Crown SVG */}
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    className="h-9 w-9 text-[#4ADE80] transition-transform duration-500 group-hover:scale-110"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 33h32" />
                    <path d="M11 33c0-8.5 5.8-15 13-15s13 6.5 13 15" />
                    <circle cx="24" cy="14" r="2.5" className="text-[#E2C57E]" />
                    <path d="M24 8v3.5M18 11l1.5 2M30 11l-1.5 2" className="text-[#E2C57E]" />
                    <path d="M6 37h36" />
                  </svg>
                </div>
                <span className="font-display text-4xl font-bold text-white/10 transition group-hover:text-[#E2C57E]/30">
                  01
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl font-semibold text-white">
                {siteData.about.pillars[0].title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E7DFD1]/80">
                {siteData.about.pillars[0].detail}
              </p>
              <div className="mt-6 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#4ADE80] to-transparent transition-all duration-500 group-hover:w-24" />
            </motion.div>

            {/* Card 02: Signature Presentation */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-3xl border border-[#C59B43]/30 bg-gradient-to-b from-[#26201A] to-[#171310] p-7 shadow-xl transition hover:border-[#E2C57E]/70"
            >
              <div className="flex items-center justify-between">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E2C57E]/40 bg-[#C59B43]/15 shadow-inner">
                  {/* Custom Decorated Clay Handi & Flame SVG */}
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    className="h-9 w-9 text-[#E2C57E] transition-transform duration-500 group-hover:scale-110"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 17h16" />
                    <path d="M18 17c-4 3-6 7.5-6 12.5C12 35.5 17.2 39 24 39s12-3.5 12-9.5c0-5-2-9.5-6-12.5" />
                    <path d="M15 26c3 2 6 2 9 0s6-2 9 0" />
                    <path d="M24 8c2 2.5 2 4.5 0 6.5-2-2-2-4 0-6.5z" />
                    <path d="M17 11l1.5 2.5M31 11l-1.5 2.5" />
                  </svg>
                </div>
                <span className="font-display text-4xl font-bold text-white/10 transition group-hover:text-[#E2C57E]/30">
                  02
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl font-semibold text-white">
                {siteData.about.pillars[1].title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E7DFD1]/80">
                {siteData.about.pillars[1].detail}
              </p>
              <div className="mt-6 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#E2C57E] to-transparent transition-all duration-500 group-hover:w-24" />
            </motion.div>

            {/* Card 03: Hygienic Execution */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-3xl border border-[#C59B43]/30 bg-gradient-to-b from-[#26201A] to-[#171310] p-7 shadow-xl transition hover:border-[#E2C57E]/70"
            >
              <div className="flex items-center justify-between">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F87171]/35 bg-[#B91C1C]/15 shadow-inner">
                  {/* Custom Purity Crest & Leaf Seal SVG */}
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    className="h-9 w-9 text-[#F87171] transition-transform duration-500 group-hover:scale-110"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M24 7l13 5.5v10c0 9.2-5.5 15.8-13 18.5C16.5 38.3 11 31.7 11 22.5v-10L24 7z" />
                    <path d="M18.5 24.5l3.8 3.8 7.5-8.5" className="text-[#E2C57E]" />
                    <circle cx="24" cy="24" r="9.5" strokeDasharray="2.5 3" className="text-[#E2C57E]/60" />
                  </svg>
                </div>
                <span className="font-display text-4xl font-bold text-white/10 transition group-hover:text-[#E2C57E]/30">
                  03
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl font-semibold text-white">
                {siteData.about.pillars[2].title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E7DFD1]/80">
                {siteData.about.pillars[2].detail}
              </p>
              <div className="mt-6 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#F87171] to-transparent transition-all duration-500 group-hover:w-24" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 7. GLIMPSE OF CONTACT PAGE (Luxury Split Invitation Card) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4EDE0] to-[#EAE0CD] py-20 sm:py-24">
        {/* Subtle Animated Gold Sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-40%", "40%", "-40%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(197, 155, 67, 0.16) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div className="grid overflow-hidden rounded-3xl border border-[#C59B43]/45 bg-white shadow-2xl lg:grid-cols-12">
            {/* Left: Editorial Contact & Direct Action Tiles */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/40 bg-[#FAF7F0] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B91C1C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                  <span>{siteData.company.since} • Book Your Event</span>
                </div>

                <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-[#1A1714] sm:text-5xl">
                  Ready to Plan Your Celebration?
                </h2>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5C554C] sm:text-base">
                  Connect directly with Palash Sarkar for bespoke wedding menus, clay-pot feasts, and complete event hospitality across Kolkata.
                </p>

                {/* Interactive Contact Tiles */}
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a
                    href={siteData.contact.phoneHref}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#C59B43]/30 bg-[#FAF7F0] p-4 transition hover:border-[#B91C1C] hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white transition group-hover:scale-105">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C554C]">
                        Call Directly
                      </span>
                      <span className="font-display text-lg font-semibold text-[#1A1714]">
                        {siteData.contact.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={siteData.contact.emailHref}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#C59B43]/30 bg-[#FAF7F0] p-4 transition hover:border-[#15803D] hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-white transition group-hover:scale-105">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C554C]">
                        Email Inquiry
                      </span>
                      <span className="block truncate text-sm font-semibold text-[#1A1714]">
                        {siteData.contact.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={siteData.location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 rounded-2xl border border-[#C59B43]/30 bg-[#FAF7F0] p-4 transition hover:border-[#C59B43] hover:bg-white hover:shadow-md sm:col-span-2"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#141210] text-[#E2C57E] transition group-hover:scale-105">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C554C]">
                        Ultadanga Office • Google Maps
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-[#1A1714]">
                        {siteData.location.fullAddress}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#C59B43]/25 pt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#B91C1C]/20 transition hover:bg-[#991B1B]"
                >
                  <span>Go to Contact &amp; Map</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteData.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition hover:bg-[#14532D]"
                >
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            {/* Right: Luxury Illuminated Buffet Visual Panel (pic1 52) */}
            <div className="relative min-h-[340px] overflow-hidden bg-[#141210] lg:col-span-5">
              <img
                src="/images/pic1 (52).jpeg"
                alt="Aayesh Caterer Illuminated Gold Mandala Buffet Counter"
                loading="lazy"
                className="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.14] brightness-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141210]/95 via-[#141210]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-8">
                <span className="inline-block rounded bg-[#C59B43] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#141210] shadow-md">
                  {siteData.company.tagline}
                </span>
                <p className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">
                  Personal Consultation with {siteData.company.owner}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E7DFD1]/85 sm:text-sm">
                  Custom menus &amp; luxury buffet setups tailored for weddings, receptions, and family milestones.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
