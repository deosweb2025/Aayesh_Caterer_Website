import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { siteData } from "../data/siteData";
import { initScrollAnimations } from "../animations/scrollAnimations";
import { useGsap } from "../hooks/useGsap";
import Container from "../components/common/Container";
import PageHeader from "../components/common/PageHeader";

export default function Contact() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState("Wedding / Reception");
  const [message, setMessage] = useState("");

  useGsap((el) => {
    initScrollAnimations(el);
  }, pageRef);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello Aayesh Caterer,%0AName: ${encodeURIComponent(
      name || "Guest"
    )}%0APhone: ${encodeURIComponent(
      phone || "Not provided"
    )}%0AOccasion: ${encodeURIComponent(
      eventType
    )}%0ADetails: ${encodeURIComponent(
      message || "Looking for catering details."
    )}`;

    window.open(
      `https://wa.me/${siteData.contact.phoneRaw}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div ref={pageRef}>
      <PageHeader
        variant="contact"
        eyebrow="Ultadanga, Kolkata • Landmark - 15 No Bus Stand"
        title="Contact & Book Your Event"
        subtitle="Reach out directly to Palash Sarkar via phone, WhatsApp, or email to discuss dates, custom menus, and guest counts."
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F0] via-[#F3EBD9] to-[#FAF7F0] py-16 sm:py-24">
        {/* Subtle Animated Gold Sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(197, 155, 67, 0.14) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Dark-Espresso Luxury Concierge Panel */}
            <div
              data-animate="fade-up"
              className="flex flex-col justify-between rounded-3xl border border-[#C59B43]/40 bg-gradient-to-b from-[#1D1814] to-[#13100D] p-7 text-white shadow-2xl sm:p-9 lg:col-span-5"
            >
              <div>
                <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#E2C57E]">
                  <span className="h-px w-7 bg-[#E2C57E]" />
                  <span>{siteData.company.since} • Direct Concierge</span>
                </div>

                <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Connect with {siteData.company.owner}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E7DFD1]/75">
                  Personal guidance for wedding banquets, clay-pot menus, live counters, and bulk food supply.
                </p>

                <div className="mt-7 space-y-3">
                  <a
                    href={siteData.contact.phoneHref}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#E2C57E]/60 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white shadow-md">
                        <Phone className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2C57E]">
                          Call Directly
                        </span>
                        <span className="font-display text-xl font-semibold text-white">
                          {siteData.contact.phoneDisplay}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:text-[#E2C57E]" />
                  </a>

                  <a
                    href={siteData.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#4ADE80]/60 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-white shadow-md">
                        <MessageCircle className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#4ADE80]">
                          WhatsApp Inquiry
                        </span>
                        <span className="font-display text-xl font-semibold text-white">
                          Chat on WhatsApp
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:text-[#4ADE80]" />
                  </a>

                  <a
                    href={siteData.contact.emailHref}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#E2C57E]/60 hover:bg-white/10"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C59B43] text-[#141210] shadow-md">
                        <Mail className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2C57E]">
                          Email Us
                        </span>
                        <span className="block truncate font-display text-lg font-semibold text-white">
                          {siteData.contact.email}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition group-hover:text-[#E2C57E]" />
                  </a>

                  <a
                    href={siteData.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#60A5FA]/60 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-md">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="h-5 w-5"
                        >
                          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3z" />
                        </svg>
                      </span>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#93C5FD]">
                          Follow on Facebook
                        </span>
                        <span className="font-display text-xl font-semibold text-white">
                          {siteData.social.facebookName}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:text-[#93C5FD]" />
                  </a>
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5 text-xs text-[#E7DFD1]/70">
                <span className="font-semibold text-[#E2C57E]">
                  {siteData.company.tagline}
                </span>{" "}
                — Serving Kolkata since 2007.
              </div>
            </div>

            {/* Right: Luxury Event Inquiry Form */}
            <form
              onSubmit={handleSubmit}
              data-animate="fade-up"
              className="flex flex-col justify-between rounded-3xl border border-[#C59B43]/40 bg-white p-7 shadow-2xl sm:p-10 lg:col-span-7"
            >
              <div>
                <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B91C1C]">
                  <span className="h-px w-8 bg-[#C59B43]" />
                  <span>Instant Event Inquiry</span>
                </div>

                <h2 className="font-display mt-3 text-3xl font-semibold text-[#1A1714] sm:text-4xl">
                  Tell Us About Your Celebration
                </h2>
                <p className="mt-1.5 text-sm text-[#5C554C]">
                  Fill in your details below to send your event inquiry directly to Palash Sarkar on WhatsApp.
                </p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C554C]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF7F0] px-4 py-3.5 text-sm text-[#1A1714] transition focus:border-[#B91C1C] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C554C]"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone number"
                      className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF7F0] px-4 py-3.5 text-sm text-[#1A1714] transition focus:border-[#B91C1C] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-occasion"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C554C]"
                  >
                    Occasion Type
                  </label>
                  <select
                    id="contact-occasion"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF7F0] px-4 py-3.5 text-sm text-[#1A1714] transition focus:border-[#B91C1C] focus:bg-white focus:outline-none"
                  >
                    <option value="Wedding / Reception">
                      Wedding / Reception
                    </option>
                    <option value="Annaprashan / Rice Ceremony">
                      Annaprashan / Rice Ceremony
                    </option>
                    <option value="Birthday / Anniversary">
                      Birthday / Anniversary
                    </option>
                    <option value="Corporate / Packed Meals">
                      Corporate / Packed Meals
                    </option>
                    <option value="Puja / Family Gathering">
                      Puja / Family Gathering
                    </option>
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C554C]"
                  >
                    Event Date, Venue &amp; Estimated Guests
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your tentative date, Kolkata venue/area, and approximate guest count..."
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF7F0] px-4 py-3.5 text-sm text-[#1A1714] transition focus:border-[#B91C1C] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#C59B43]/25 pt-6">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#15803D]/20 transition hover:bg-[#14532D] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
                <a
                  href={siteData.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B91C1C] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Or Call {siteData.contact.phoneDisplay}</span>
                </a>
              </div>
            </form>
          </div>

          {/* Unified Luxury Location & Interactive Map Card */}
          <div className="mt-12 grid overflow-hidden rounded-3xl border border-[#C59B43]/45 bg-white shadow-2xl lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/40 bg-[#FAF7F0] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B91C1C]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{siteData.location.landmark}</span>
                </div>

                <h2 className="font-display mt-4 text-3xl font-semibold text-[#1A1714] sm:text-4xl">
                  {siteData.company.fullTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#5C554C]">
                  {siteData.location.fullAddress}
                </p>

                <div className="mt-6 overflow-hidden rounded-2xl border border-[#C59B43]/30">
                  <img
                    src="/images/contact-header-enhanced.jpg"
                    alt="Aayesh Caterer Illuminated Counter"
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover contrast-[1.05] saturate-[1.1]"
                  />
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={siteData.location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg transition hover:bg-[#991B1B]"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Google Maps Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="min-h-[380px] bg-[#FAF7F0] lg:col-span-7">
              <iframe
                title="Aayesh Caterer Ultadanga Kolkata Location Map"
                src={siteData.location.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
