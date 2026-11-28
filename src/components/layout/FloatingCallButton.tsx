import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { siteData } from "../../data/siteData";

export default function FloatingCallButton() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      {/* Animated WhatsApp Floating Icon Button */}
      <motion.a
        href={siteData.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteData.company.name} on WhatsApp`}
        title="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 }}
        whileHover={{ scale: 1.12, y: -2 }}
        whileTap={{ scale: 0.94 }}
        className="group relative flex h-13 w-13 items-center justify-center rounded-full border border-white/25 bg-[#25D366] text-white shadow-xl shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/45 opacity-60"
        />
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="relative h-6 w-6 transition-transform duration-300 group-hover:rotate-6"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.12c-.24.68-1.42 1.3-1.95 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.04-2.48c.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.73-.16 1.41z" />
        </svg>
      </motion.a>

      {/* Animated Call Floating Icon Button */}
      <motion.a
        href={siteData.contact.phoneHref}
        aria-label={`Call ${siteData.company.name} at ${siteData.contact.phoneDisplay}`}
        title={`Call ${siteData.contact.phoneDisplay}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.25 }}
        whileHover={{ scale: 1.12, y: -2 }}
        whileTap={{ scale: 0.94 }}
        className="group relative flex h-13 w-13 items-center justify-center rounded-full border border-[#E2C57E]/60 bg-[#B91C1C] text-white shadow-xl shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B43]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-[#B91C1C]/50 opacity-60"
        />
        <Phone className="relative h-5 w-5 transition-transform duration-300 group-hover:-rotate-12" />
      </motion.a>
    </div>
  );
}
