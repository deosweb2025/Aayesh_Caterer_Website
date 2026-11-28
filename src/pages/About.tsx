import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, UserCheck } from "lucide-react";
import { siteData } from "../data/siteData";
import { initScrollAnimations } from "../animations/scrollAnimations";
import { useGsap } from "../hooks/useGsap";
import Container from "../components/common/Container";
import PageHeader from "../components/common/PageHeader";

const craftSteps = [
  {
    step: "01",
    title: "Bespoke Menu Consultation",
    detail:
      "Every event begins with a personal discussion with Palash Sarkar to tailor authentic Bengali and multi-cuisine courses to your occasion and guest count.",
  },
  {
    step: "02",
    title: "Fresh Whole-Spice Kitchen",
    detail:
      "Dishes are slow-cooked fresh for your event using hand-selected spices, quality meats, and traditional recipes—never rushed or pre-packaged.",
  },
  {
    step: "03",
    title: "Illuminated Counters & Clay Pots",
    detail:
      "From backlit golden mandala buffet counters and carved fruit displays to decorated earthen handis, presentation is crafted to impress every guest.",
  },
  {
    step: "04",
    title: "Uniformed Service & Sealed Parcels",
    detail:
      "Trained, uniformed stewards manage live stations and table service seamlessly, backed by hygienic sealed takeaway packaging.",
  },
];

export default function About() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGsap((el) => {
    initScrollAnimations(el);
  }, pageRef);

  return (
    <div ref={pageRef}>
      <PageHeader
        variant="about"
        eyebrow={siteData.about.eyebrow}
        title={siteData.about.title}
        subtitle="Authentic Kolkata catering led with personal care, refined presentation, and zero stress for the host."
      />

      {/* Section 1: Story & Overlapping Architectural Photos */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF7F0] via-[#F4EDE0] to-[#FAF7F0] py-16 sm:py-24">
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-40%", "40%", "-40%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 32%, rgba(197, 155, 67, 0.14) 50%, transparent 68%)",
          }}
        />
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          animate={{ x: [-24, 24, -24] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 h-full w-[108%] -left-[4%] text-[#C59B43]/35"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M0 120 Q 360 40 720 130 T 1440 110" />
          <path d="M0 260 Q 400 340 780 240 T 1440 270" strokeOpacity="0.65" />
          <path d="M0 400 Q 340 320 740 410 T 1440 380" strokeOpacity="0.45" />
        </motion.svg>

        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Overlapping Architectural Frame (pic1 45 & 14) */}
            <div className="relative pb-10 sm:pb-14 lg:col-span-6">
              <div className="relative w-[88%] overflow-hidden rounded-t-[3.5rem] rounded-b-2xl border border-[#C59B43]/50 bg-[#141210] shadow-2xl">
                <img
                  src="/images/pic1 (45).jpeg"
                  alt="Illuminated Mandala Buffet Counter"
                  className="aspect-[4/4.3] w-full object-cover contrast-[1.06] saturate-[1.14] brightness-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E2C57E]">
                    Luxury Decor &amp; Buffet Styling
                  </span>
                </div>
              </div>

              <div className="absolute right-0 bottom-0 w-[64%] overflow-hidden rounded-2xl border-2 border-[#C59B43]/60 bg-[#141210] shadow-2xl ring-6 ring-[#FAF7F0] sm:w-[58%]">
                <img
                  src="/images/pic1 (14).jpeg"
                  alt="Illuminated Golden Salad & Buffet Counter"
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

            {/* Story & Pillars */}
            <div className="lg:col-span-6" data-animate="fade-up">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C59B43]/35 bg-white px-4 py-1.5 text-xs font-semibold text-[#15803D] shadow-sm">
                <UserCheck className="h-4 w-4 text-[#B91C1C]" />
                <span>
                  {siteData.company.since} • Proprietor: {siteData.company.owner}
                </span>
              </div>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5C554C] sm:text-lg">
                {siteData.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div
                data-animate="stagger-group"
                className="mt-8 grid gap-4 sm:grid-cols-3"
              >
                {siteData.about.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    data-animate="stagger-item"
                    className="rounded-xl border border-[#C59B43]/35 bg-white p-4 shadow-sm"
                  >
                    <h2 className="font-display text-lg font-semibold text-[#1A1714]">
                      {pillar.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C554C]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2: Luxury Hospitality Craft & Process (Bright Champagne-Gold Luxury) */}
      <section className="relative overflow-hidden border-t border-[#C59B43]/35 bg-gradient-to-br from-[#F4ECE0] via-[#FAF7F0] to-[#EFE5D2] py-20 text-[#1A1714] sm:py-28">
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(197, 155, 67, 0.16) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div data-animate="fade-up" className="mb-12 text-center">
            <span className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#B91C1C]">
              <span className="h-px w-8 bg-[#C59B43]" />
              <span>The Aayesh Craft</span>
              <span className="h-px w-8 bg-[#C59B43]" />
            </span>
            <h2 className="font-display mt-4 text-3xl font-semibold text-[#1A1714] sm:text-5xl">
              How We Orchestrate Your Celebration
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5C554C] sm:text-base">
              Four thoughtful stages designed so you enjoy every moment with your family and guests.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {craftSteps.map((item, idx) => (
              <motion.article
                key={item.step}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-3xl border border-[#C59B43]/35 bg-white p-7 shadow-lg shadow-[#C59B43]/10 transition hover:border-[#C59B43] hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C59B43]/35 bg-[#FAF7F0] shadow-inner">
                    {idx === 0 && (
                      <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        className="h-8 w-8 text-[#15803D] transition-transform duration-500 group-hover:scale-110"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="9" y="6" width="22" height="28" rx="3" />
                        <path d="M14 14h12M14 20h12M14 26h8" className="text-[#C59B43]" />
                      </svg>
                    )}
                    {idx === 1 && (
                      <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        className="h-8 w-8 text-[#B91C1C] transition-transform duration-500 group-hover:scale-110"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M8 21h24" />
                        <path d="M10 21c0 6.5 4.5 11 10 11s10-4.5 10-11" />
                        <path d="M15 15c0-2 1.5-3 1.5-5M20 15c0-2 1.5-3 1.5-5M25 15c0-2 1.5-3 1.5-5" className="text-[#C59B43]" />
                      </svg>
                    )}
                    {idx === 2 && (
                      <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        className="h-8 w-8 text-[#C59B43] transition-transform duration-500 group-hover:scale-110"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M13 15h14" />
                        <path d="M15 15c-3.5 2.5-5 6.5-5 10.5C10 30.5 14.5 34 20 34s10-3.5 10-8.5c0-4-1.5-8-5-10.5" />
                        <path d="M12.5 23c2.5 1.5 5 1.5 7.5 0s5-1.5 7.5 0" />
                        <path d="M20 7c1.6 2 1.6 3.5 0 5.5-1.6-2-1.6-3.5 0-5.5z" className="text-[#B91C1C]" />
                      </svg>
                    )}
                    {idx === 3 && (
                      <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        className="h-8 w-8 text-[#15803D] transition-transform duration-500 group-hover:scale-110"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 27h26" />
                        <path d="M9.5 27c0-7 4.7-12.5 10.5-12.5S30.5 20 30.5 27" />
                        <circle cx="20" cy="11" r="2" className="text-[#C59B43]" />
                        <path d="M6 31h28" />
                      </svg>
                    )}
                  </div>

                  <span className="font-display text-4xl font-bold text-[#C59B43]/25 transition group-hover:text-[#C59B43]/55">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-semibold text-[#1A1714]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
                  {item.detail}
                </p>
                <div className="mt-6 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#C59B43] to-transparent transition-all duration-500 group-hover:w-24" />
              </motion.article>
            ))}
          </div>

          {/* Proprietor Promise Callout */}
          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#C59B43]/45 bg-white p-8 text-center shadow-xl sm:flex-row sm:text-left">
            <div>
              <span className="inline-block rounded bg-[#B91C1C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-white">
                {siteData.company.tagline} • {siteData.company.since}
              </span>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[#1A1714] sm:text-3xl">
                Plan Your Event Directly with {siteData.company.owner}
              </h3>
              <p className="mt-1 text-sm text-[#5C554C]">
                {siteData.location.fullAddress}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#C59B43] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#141210] shadow-md transition hover:bg-[#E2C57E]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={siteData.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#991B1B]"
              >
                <Phone className="h-4 w-4" />
                <span>{siteData.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
