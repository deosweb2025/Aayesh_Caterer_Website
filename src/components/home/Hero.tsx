import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Volume2, VolumeX } from "lucide-react";
import { siteData } from "../../data/siteData";
import { initHeroAnimations } from "../../animations/heroAnimations";
import { useGsap } from "../../hooks/useGsap";
import Container from "../common/Container";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useGsap((el) => {
    initHeroAnimations(el);
  }, heroRef);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted && video.paused) {
      void video.play();
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      ref={heroRef}
      className="relative flex h-[100dvh] min-h-[600px] max-h-[960px] items-center overflow-hidden bg-[#141210] pt-20 pb-20 text-white"
    >
      {/* Full-Screen Cinematic Background Video */}
      <video
        ref={videoRef}
        src="/videos/videos1 (1).mp4"
        poster="/images/pic1 (50).jpeg"
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Light Warm Vignette + Center Soft Spotlight for Mobile & Desktop Readability */}
      <div className="pointer-events-none absolute inset-0 bg-[#141210]/32" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,18,16,0.68)_0%,rgba(20,18,16,0.25)_58%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141210]/65 via-transparent to-[#141210]/40" />

      {/* Compact Luxury Sound Toggle (Top-Right below Navbar — zero overlap) */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? "Unmute hero video audio" : "Mute hero video audio"}
        aria-pressed={!isMuted}
        title={isMuted ? "Unmute Audio" : "Mute Audio"}
        className={`group absolute top-20 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 sm:top-24 sm:right-8 sm:h-11 sm:w-11 cursor-pointer ${
          isMuted
            ? "border-[#E2C57E]/45 bg-[#141210]/70 text-[#E2C57E] hover:border-[#E2C57E] hover:bg-[#141210]/90"
            : "border-[#E2C57E] bg-[#B91C1C]/90 text-white shadow-lg shadow-[#B91C1C]/35"
        }`}
      >
        {!isMuted && (
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full border border-[#E2C57E]/50 opacity-60"
          />
        )}
        {isMuted ? (
          <VolumeX className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
        ) : (
          <Volume2 className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
        )}
      </button>

      <Container className="relative z-10 px-5 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div data-hero-reveal className="flex justify-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/40 bg-[#141210]/55 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E2C57E] backdrop-blur-sm sm:text-xs sm:tracking-[0.28em]">
              <span>{siteData.hero.eyebrow}</span>
            </p>
          </div>

          <h1
            data-hero-reveal
            className="mt-4 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 leading-none sm:mt-3 sm:gap-x-3"
          >
            <span className="font-script text-[3.35rem] text-[#4ADE80] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)] sm:text-7xl lg:text-8xl">
              Aayesh
            </span>
            <span className="font-display text-[2.65rem] font-bold italic tracking-wide text-[#F87171] drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
              Caterer
            </span>
          </h1>

          <div data-hero-reveal className="mt-4 flex justify-center">
            <span className="inline-block rounded bg-[#B91C1C] px-4 py-1.5 text-[11px] font-bold tracking-[0.3em] text-white uppercase shadow-lg sm:text-xs">
              {siteData.hero.tagline}
            </span>
          </div>

          <p
            data-hero-reveal
            className="mx-auto mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:mt-5 sm:max-w-xl sm:text-base lg:text-lg"
          >
            {siteData.hero.description}
          </p>

          <div
            data-hero-reveal
            className="mx-auto mt-6 flex max-w-[260px] flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B43] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#141210] shadow-xl transition hover:bg-[#E2C57E] sm:py-3 sm:text-sm"
            >
              <span>{siteData.hero.primaryCTA}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={siteData.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-[#141210]/55 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-[#E2C57E] hover:bg-[#B91C1C] sm:py-3 sm:text-sm"
            >
              <Phone className="h-4 w-4" />
              <span>{siteData.hero.secondaryCTA}</span>
            </a>
          </div>
        </div>
      </Container>

      {/* Luxury Scrolling Marquee Ribbon — Bridges Hero & About */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 overflow-hidden border-y border-[#C59B43]/45 bg-[#141210]/85 py-3 backdrop-blur-md select-none"
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="flex items-center gap-8 text-xs font-bold uppercase tracking-[0.28em]">
              <span className="text-[#E2C57E]">Taste With Rest</span>
              <span className="text-[#B91C1C]">✦</span>
              <span className="text-white/90">Aayesh Caterer</span>
              <span className="text-[#C59B43]">✦</span>
              <span className="text-[#4ADE80]">Since 2007</span>
              <span className="text-[#C59B43]">✦</span>
              <span className="text-white/85">Ultadanga, Kolkata</span>
              <span className="text-[#B91C1C]">✦</span>
              <span className="text-[#E2C57E]">Wedding Banquets &amp; Clay-Pot Feasts</span>
              <span className="text-[#C59B43]">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
