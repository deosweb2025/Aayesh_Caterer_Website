import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Expand, Phone } from "lucide-react";
import { siteData, type MediaItem } from "../data/siteData";
import { initScrollAnimations } from "../animations/scrollAnimations";
import { useGsap } from "../hooks/useGsap";
import Container from "../components/common/Container";
import PageHeader from "../components/common/PageHeader";

interface ServicesProps {
  onOpenMedia: (item: MediaItem, list?: MediaItem[]) => void;
}

export default function Services({ onOpenMedia }: ServicesProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useGsap((el) => {
    initScrollAnimations(el);
  }, pageRef);

  return (
    <div ref={pageRef}>
      <PageHeader
        variant="services"
        eyebrow="Tailored Event Hospitality"
        title="Our Catering Services"
        subtitle="From royal wedding banquets and authentic Bengali clay-pot feasts to live fruit artistry and hygienic bulk meal parcels."
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F0] via-[#F4ECE0] to-[#FAF7F0] py-16 sm:py-24">
        {/* Subtle Animated Gold Sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(197, 155, 67, 0.14) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div className="space-y-10">
            {siteData.services.map((service, idx) => {
              const isEven = idx % 2 === 1;
              const displayImage =
                idx === 0 ? "/images/services-header-enhanced.jpg" : service.image;

              return (
                <motion.article
                  key={service.number}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="grid items-stretch overflow-hidden rounded-3xl border border-[#C59B43]/40 bg-white shadow-xl shadow-[#C59B43]/10 lg:grid-cols-12"
                >
                  {/* Full-Bleed Photo Panel */}
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia({
                        id: `service-${service.number}`,
                        type: "image",
                        src: displayImage,
                        title: service.title,
                        category: "Luxury Buffets",
                      })
                    }
                    className={`group relative min-h-[260px] overflow-hidden bg-[#141210] cursor-pointer text-left lg:col-span-5 ${isEven ? "lg:order-2" : ""
                      }`}
                  >
                    <img
                      src={displayImage}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover contrast-[1.06] saturate-[1.12] transition duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full border border-[#E2C57E]/55 bg-black/75 px-3.5 py-1 font-display text-sm font-bold tracking-widest text-[#E2C57E] backdrop-blur">
                      {service.number}
                    </span>

                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition group-hover:bg-[#C59B43] group-hover:text-[#141210]">
                      <Expand className="h-4 w-4" />
                    </span>

                    <span className="absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2C57E]">
                      Click to enlarge
                    </span>
                  </button>

                  {/* Editorial Content Panel */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${isEven ? "lg:order-1" : ""
                      }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-3xl font-bold text-[#B91C1C]">
                          {service.number}
                        </span>
                        <span className="h-px w-8 bg-[#C59B43]" />
                        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#15803D]">
                          {service.subtitle}
                        </span>
                      </div>

                      <h2 className="font-display mt-3 text-3xl font-semibold text-[#1A1714] sm:text-4xl">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[#5C554C] sm:text-base">
                        {service.description}
                      </p>

                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {service.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 rounded-xl border border-[#C59B43]/25 bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-medium text-[#1A1714] sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#C59B43]/25 pt-5">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#991B1B]"
                      >
                        <span>Inquire for This Service</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={siteData.contact.phoneHref}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#15803D] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{siteData.contact.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Official Menu & Price List */}
          <div id="menu-prices" className="mt-18">
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#B91C1C]">
                <span className="h-px w-8 bg-[#C59B43]" />
                <span>Aayesh Caterer • Special Menu</span>
                <span className="h-px w-8 bg-[#C59B43]" />
              </span>
              <h3 className="font-display mt-2.5 text-3xl font-semibold text-[#1A1714] sm:text-5xl">
                Signature Dishes, Combos &amp; Pricing
              </h3>
              <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#5C554C] sm:text-base">
                Freshly prepared starters, meal combos, and royal biriyani specials available for pre-order and event catering.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {siteData.menuCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#C59B43]/40 bg-white p-6 shadow-lg shadow-[#C59B43]/10 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C59B43]/25 pb-4">
                      <h4 className="font-display text-2xl font-semibold text-[#1A1714] sm:text-3xl">
                        {cat.title}
                      </h4>
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                          cat.id === "biriyani-chaap"
                            ? "bg-[#15803D]/15 text-[#15803D]"
                            : "bg-[#B91C1C]/10 text-[#B91C1C]"
                        }`}
                      >
                        {cat.badge}
                      </span>
                    </div>

                    <ul className="mt-5 divide-y divide-[#C59B43]/20">
                      {cat.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-center justify-between gap-4 py-3 text-sm sm:text-base"
                        >
                          <span className="font-medium text-[#1A1714]">
                            {item.name}
                          </span>
                          <span className="shrink-0 font-display text-lg font-bold text-[#B91C1C]">
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {cat.note && (
                    <div className="mt-5 rounded-xl border border-[#15803D]/25 bg-[#15803D]/8 px-4 py-2.5 text-xs font-semibold text-[#15803D]">
                      Note: {cat.note}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href={siteData.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg transition hover:bg-[#14532D]"
              >
                <Phone className="h-4 w-4" />
                <span>Order Menu / Request Custom Quote on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Social & Milestone Celebrations */}
          <div className="mt-18">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#B91C1C]">
                <span className="h-px w-8 bg-[#C59B43]" />
                <span>Celebrations &amp; Special Occasions</span>
                <span className="h-px w-8 bg-[#C59B43]" />
              </span>
              <h3 className="font-display mt-2.5 text-3xl font-semibold text-[#1A1714] sm:text-4xl">
                Tailored Menus for Every Milestone
              </h3>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {siteData.socialEvents.map((ev) => (
                <motion.div
                  key={ev.num}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group rounded-3xl border border-[#C59B43]/35 bg-white p-6 shadow-sm transition hover:border-[#C59B43] hover:shadow-xl sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-[#C59B43]">
                      {ev.num}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                  </div>
                  <h4 className="font-display mt-3 text-2xl font-semibold text-[#1A1714]">
                    {ev.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C554C]">
                    {ev.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#C59B43]/20 pt-3.5">
                    {ev.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-[#1A1714] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Corporate & Business Catering Section */}
          <div className="mt-16 rounded-3xl border border-[#C59B43]/40 bg-[#181411] p-7 text-white shadow-2xl sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#E2C57E]">
                  <span className="h-px w-8 bg-[#E2C57E]" />
                  <span>Corporate Catering Solutions</span>
                </div>
                <h3 className="font-display mt-2.5 text-3xl font-semibold text-white sm:text-4xl">
                  Seamless Service for Business &amp; Corporate Events
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#E7DFD1]/75 sm:text-sm">
                From high-stakes business meetings and conferences to training seminars and office celebrations—including vegetarian, vegan, and gluten-free options.
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {siteData.corporateEvents.map((corp) => (
                <div
                  key={corp.num}
                  className="rounded-2xl border border-white/10 bg-[#231D18] p-5 transition hover:border-[#C59B43]/55"
                >
                  <span className="font-display text-xl font-bold text-[#E2C57E]">
                    {corp.num}
                  </span>
                  <h4 className="font-display mt-2 text-xl font-semibold text-white">
                    {corp.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#E7DFD1]/80">
                    {corp.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              {siteData.corporatePillars.map((cp) => (
                <div key={cp.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-[#E2C57E]">
                      {cp.title}
                    </h5>
                    <p className="mt-0.5 text-xs text-[#E7DFD1]/75">{cp.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Luxury CTA Banner with Illuminated Backdrop */}
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-[#C59B43]/45 bg-[#141210] p-8 text-white shadow-2xl sm:p-12">
            <img
              src="/images/pic1 (45).jpeg"
              alt="Aayesh Caterer Illuminated Buffet"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/80 to-[#141210]/65" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="inline-block rounded bg-[#B91C1C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-white">
                  {siteData.company.since} • {siteData.company.tagline}
                </span>
                <h3 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
                  Planning an upcoming wedding or celebration?
                </h3>
                <p className="mt-1.5 text-sm text-[#E7DFD1]/85 sm:text-base">
                  Speak directly with {siteData.company.owner} for custom menu planning &amp; availability.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteData.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#991B1B]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{siteData.contact.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C59B43] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#141210] shadow-lg transition hover:bg-[#E2C57E]"
                >
                  <span>Inquire Online</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
