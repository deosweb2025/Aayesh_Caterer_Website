import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#C59B43]/35 bg-gradient-to-b from-[#1B1210] via-[#120D0C] to-[#0A0807] text-[#E7DFD1]">
      {/* Concentric Golden Banquet Halo Ripples (Exclusive to Footer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        {[0, 1, 2].map((ring) => (
          <motion.span
            key={ring}
            animate={{ scale: [0.65, 1.45], opacity: [0.35, 0] }}
            transition={{
              duration: 7,
              delay: ring * 2.2,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute h-80 w-80 rounded-full border border-[#C59B43]/35 sm:h-[28rem] sm:w-[28rem]"
          />
        ))}
      </div>

      {/* Twinkling Evening Gold Starlight Sparks */}
      {[
        { top: "18%", left: "12%", delay: 0.2, duration: 3.6 },
        { top: "32%", left: "26%", delay: 1.1, duration: 4.2 },
        { top: "68%", left: "18%", delay: 0.6, duration: 3.8 },
        { top: "22%", left: "48%", delay: 1.8, duration: 4.5 },
        { top: "74%", left: "54%", delay: 0.4, duration: 3.4 },
        { top: "26%", left: "72%", delay: 1.4, duration: 4.0 },
        { top: "62%", left: "82%", delay: 0.9, duration: 3.9 },
        { top: "38%", left: "90%", delay: 2.0, duration: 4.4 },
      ].map((star, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          animate={{ opacity: [0.15, 0.95, 0.15], scale: [0.8, 1.4, 0.8] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: star.top, left: star.left }}
          className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#E2C57E] shadow-[0_0_8px_rgba(226,197,126,0.9)]"
        />
      ))}

      {/* Top Gold Shimmer Line */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-60%", "160%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-0 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#E2C57E] to-transparent"
      />

      <Container className="relative z-10 py-14 lg:py-16">
        {/* Top Ornamental Crest */}
        <div className="mb-10 flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B43]/40" />
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E2C57E]">
            {siteData.company.since} • {siteData.company.tagline}
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B43]/40" />
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex flex-col items-start gap-2">
              <span className="inline-flex flex-col items-end leading-none">
                <span className="font-script text-4xl text-[#4ADE80] sm:text-5xl">
                  Aayesh
                </span>
                <span className="font-script -mt-1 text-xl text-[#EF4444] sm:text-2xl">
                  Caterer
                </span>
              </span>
              <span className="inline-block w-fit rounded bg-[#B91C1C] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.26em] text-white uppercase">
                {siteData.company.tagline}
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E7DFD1]/80">
              {siteData.company.description}
            </p>

            <p className="mt-4 text-xs font-semibold tracking-wide text-[#E2C57E]">
              Proprietor: {siteData.company.owner}
            </p>
          </div>

          {/* 5-Page Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xl font-semibold text-white">
              Explore Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteData.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 text-[#E7DFD1]/75 transition hover:translate-x-1 hover:text-[#E2C57E]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#C59B43]/70" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xl font-semibold text-white">
              Visit &amp; Connect
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#E7DFD1]/80">
              <a
                href={siteData.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition hover:text-[#E2C57E]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]" />
                <span>{siteData.location.fullAddress}</span>
              </a>

              <a
                href={siteData.contact.phoneHref}
                className="flex items-center gap-3 transition hover:text-[#E2C57E]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C59B43]" />
                <span>{siteData.contact.phoneDisplay}</span>
              </a>

              <a
                href={siteData.contact.emailHref}
                className="flex items-center gap-3 transition hover:text-[#E2C57E]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C59B43]" />
                <span>{siteData.contact.email}</span>
              </a>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={siteData.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B43]/35 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#E2C57E] hover:bg-[#C59B43]/15 hover:text-[#E2C57E]"
                >
                  <span>Facebook: {siteData.social.facebookName}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={siteData.location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B43]/35 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#E2C57E] hover:bg-[#C59B43]/15 hover:text-[#E2C57E]"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Bottom Bar — Company hyperlink + Required DEOS Attribution (NO "All rights reserved" text) */}
        <div className="mt-12 flex flex-col items-center justify-center gap-2 border-t border-[#C59B43]/25 pt-8 text-center text-xs text-[#E7DFD1]/75">
          <div>
            <Link
              to="/"
              className="font-semibold text-[#E2C57E] underline-offset-4 hover:underline"
            >
              {siteData.company.fullTitle}
            </Link>
            <span className="mx-2 text-white/30">•</span>
            <span>{siteData.location.area}</span>
          </div>

          <div>
            <span>Designed &amp; Developed by</span>
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
            >
              Digital Exposure Online Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
