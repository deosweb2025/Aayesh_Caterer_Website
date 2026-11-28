import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { siteData } from "../../data/siteData";
import Container from "../common/Container";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useLightBar = scrolled || !isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        useLightBar
          ? "border-b border-[#C59B43]/25 bg-[#FAF7F0]/95 py-2.5 shadow-sm backdrop-blur-md"
          : "bg-gradient-to-b from-[#141210]/85 via-[#141210]/45 to-transparent py-4"
      }`}
    >
      <Container className="flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link
          to="/"
          className="group flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-[#C59B43]"
        >
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-script text-2xl sm:text-3xl transition-colors ${
                useLightBar ? "text-[#15803D]" : "text-[#4ADE80]"
              }`}
            >
              Aayesh
            </span>
            <span
              className={`font-display text-lg font-bold italic tracking-wide sm:text-xl ${
                useLightBar ? "text-[#B91C1C]" : "text-[#F87171]"
              }`}
            >
              Caterer
            </span>
          </div>
          <span
            className={`mt-0.5 text-[9px] font-bold tracking-[0.28em] uppercase ${
              useLightBar ? "text-[#5C554C]" : "text-[#E2C57E]"
            }`}
          >
            {siteData.company.tagline}
          </span>
        </Link>

        {/* Desktop 5-Page Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {siteData.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative py-1 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? useLightBar
                      ? "text-[#B91C1C]"
                      : "text-[#E2C57E]"
                    : useLightBar
                    ? "text-[#1A1714] hover:text-[#B91C1C]"
                    : "text-white/90 hover:text-[#E2C57E]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C59B43]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={siteData.contact.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-[#B91C1C] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-md transition hover:bg-[#991B1B] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{siteData.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden cursor-pointer ${
              useLightBar
                ? "border-[#1A1714]/15 bg-white text-[#1A1714]"
                : "border-white/25 bg-black/30 text-white"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#C59B43]/25 bg-[#141210] text-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-5">
              {siteData.navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition ${
                      isActive
                        ? "bg-white/10 text-[#E2C57E]"
                        : "text-white/90 hover:bg-white/5 hover:text-[#E2C57E]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
                <a
                  href={siteData.contact.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#B91C1C] py-3 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  Call {siteData.contact.phoneDisplay}
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
