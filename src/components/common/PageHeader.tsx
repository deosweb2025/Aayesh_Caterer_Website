import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, MapPin, Phone, Camera, Film } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "./Container";

export type PageVariant = "about" | "services" | "gallery" | "contact";

interface PageHeaderProps {
  variant: PageVariant;
  eyebrow: string;
  title: string;
  subtitle: string;
}

/**
 * Four completely distinct, luxury Page Headers — one bespoke identity
 * for About, Services, Gallery, and Contact.
 */
export default function PageHeader({
  variant,
  eyebrow,
  title,
  subtitle,
}: PageHeaderProps) {
  if (variant === "about") {
    return (
      <section className="relative overflow-hidden border-b border-[#C59B43]/35 bg-gradient-to-br from-[#FAF7F0] via-[#F2E9D8] to-[#FAF7F0] pt-28 pb-16 sm:pt-34 sm:pb-22">
        {/* Soft Warm Champagne & Saffron Animated Glow */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-40%", "40%", "-40%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(197, 155, 67, 0.16) 50%, transparent 66%)",
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-6 top-12 h-80 w-80 rounded-full bg-[#C59B43]/20 blur-3xl"
        />

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C554C]">
                <Link to="/" className="hover:text-[#B91C1C]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-[#15803D]">About</span>
              </div>

              <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#15803D]">
                <span className="h-px w-8 bg-[#C59B43]" />
                <span>
                  {siteData.company.since} • {eyebrow}
                </span>
              </div>

              <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.06] text-[#1A1714] sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C554C] sm:text-lg">
                {subtitle}
              </p>
            </div>

            {/* Option A: Modern Double-Gold Magazine Frame + Overlapping Crest */}
            <div className="relative pb-6 lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#C59B43]/60 bg-white p-2 shadow-2xl shadow-[#C59B43]/15">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/images/about-header-enhanced.jpg"
                    alt="Aayesh Caterer Luxury Illuminated Buffet & Chef Station"
                    className="aspect-[16/11] w-full object-cover object-center contrast-[1.04] saturate-[1.08]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
              </div>

              {/* Overlapping Luxury Heritage Crest */}
              <div className="absolute -bottom-1 left-4 rounded-2xl border border-[#C59B43]/60 bg-[#141210]/92 px-5 py-3 text-white shadow-xl backdrop-blur-md sm:left-6">
                <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-[#E2C57E]">
                  {siteData.company.since} • {siteData.company.tagline}
                </span>
                <span className="font-display mt-0.5 block text-lg font-semibold text-white">
                  Led by {siteData.company.owner}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "services") {
    return (
      <section className="relative overflow-hidden bg-[#141210] pt-28 pb-16 text-white sm:pt-36 sm:pb-22">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/services-header-enhanced.jpg"
            alt="Luxury Banquet Setup"
            className="h-full w-full object-cover opacity-80 contrast-[1.04] saturate-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/72 via-[#141210]/38 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/65 via-transparent to-[#141210]/35" />
        </div>

        {/* Animated Gold Spotlight Sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(226, 197, 126, 0.14) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            <Link to="/" className="hover:text-[#E2C57E]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#E2C57E]">Services</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.26em] text-[#E2C57E]">
              <span className="h-px w-8 bg-[#E2C57E]" />
              <span>{eyebrow}</span>
            </div>
            <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.06] text-white sm:text-6xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#E7DFD1]/85 sm:text-lg">
              {subtitle}
            </p>
          </div>

          {/* 6-Pillar Service Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3 lg:grid-cols-6">
            {siteData.services.map((s) => (
              <div
                key={s.number}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm"
              >
                <span className="font-display text-lg font-bold text-[#E2C57E]">
                  {s.number}
                </span>
                <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-white">
                  {s.title}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "gallery") {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-[#7F1D1D] via-[#450A0A] to-[#141210] pt-28 pb-16 text-white sm:pt-36 sm:pb-20">
        {/* Animated Gold Sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(226, 197, 126, 0.14) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                <Link to="/" className="hover:text-[#E2C57E]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-[#E2C57E]">Gallery</span>
              </div>
              <span className="inline-block rounded bg-[#C59B43] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#141210]">
                {eyebrow}
              </span>
              <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.06] text-white sm:text-6xl">
                {title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {subtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-black/30 px-4 py-2.5 backdrop-blur">
                  <Camera className="h-4 w-4 text-[#E2C57E]" />
                  <span className="font-display text-lg font-bold text-white">
                    57 Photos
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-black/30 px-4 py-2.5 backdrop-blur">
                  <Film className="h-4 w-4 text-[#E2C57E]" />
                  <span className="font-display text-lg font-bold text-white">
                    8 Videos
                  </span>
                </div>
              </div>
            </div>

            {/* 3-Tile Miniature Preview Strip (Visible on Mobile & Desktop) */}
            <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3 lg:col-span-5 lg:mt-0">
              {["/images/pic1 (35).jpeg", "/images/pic1 (25).jpeg", "/images/pic1 (40).jpeg"].map(
                (src, i) => (
                  <div
                    key={src}
                    className={`overflow-hidden rounded-2xl border border-[#E2C57E]/50 shadow-2xl ${
                      i === 1 ? "-translate-y-2 sm:-translate-y-3" : "translate-y-1 sm:translate-y-2"
                    }`}
                  >
                    <img
                      src={src}
                      alt="Aayesh Caterer Portfolio Highlight"
                      className="aspect-[3/4] w-full scale-[1.06] object-cover object-center brightness-[1.06] contrast-[1.08] saturate-[1.15]"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </Container>
      </section>
    );
  }

  // contact — Deep Emerald & Illuminated Mandala Backdrop
  return (
    <section className="relative overflow-hidden bg-[#132219] pt-28 pb-16 text-white sm:pt-36 sm:pb-20">
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/contact-header-enhanced.jpg"
          alt="Aayesh Caterer Illuminated Buffet"
          className="h-full w-full object-cover object-center opacity-80 contrast-[1.04] saturate-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1F16]/82 via-[#132219]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1F16]/65 via-transparent to-[#0F1F16]/30" />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
              <Link to="/" className="hover:text-[#E2C57E]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#4ADE80]">Contact</span>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.22em] text-[#4ADE80]">
              <MapPin className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-tight text-white sm:text-6xl">
              {title}
            </h1>
            <p className="mt-3 text-base text-[#E7DFD1]/85 sm:text-lg">
              {subtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={siteData.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#991B1B]"
            >
              <Phone className="h-4 w-4" />
              <span>{siteData.contact.phoneDisplay}</span>
            </a>
            <a
              href={siteData.location.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E2C57E]/50 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#E2C57E] backdrop-blur transition hover:bg-[#C59B43] hover:text-[#141210]"
            >
              <MapPin className="h-4 w-4" />
              <span>Open Google Maps</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
