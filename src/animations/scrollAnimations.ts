import { gsap, ScrollTrigger } from "./gsapConfig";

export function initScrollAnimations(scope: HTMLElement) {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced) return;

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)",
    },
    (context) => {
      const { isDesktop } = context.conditions ?? { isDesktop: true };

      gsap.utils
        .toArray<HTMLElement>("[data-animate='fade-up']", scope)
        .forEach((el) => {
          gsap.from(el, {
            y: isDesktop ? 24 : 14,
            opacity: 0,
            duration: isDesktop ? 0.65 : 0.45,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          });
        });

      gsap.utils
        .toArray<HTMLElement>("[data-animate='stagger-group']", scope)
        .forEach((group) => {
          const items = group.querySelectorAll("[data-animate='stagger-item']");
          if (!items.length) return;
          gsap.from(items, {
            y: isDesktop ? 20 : 12,
            opacity: 0,
            duration: isDesktop ? 0.55 : 0.4,
            stagger: isDesktop ? 0.08 : 0.05,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 92%",
              once: true,
            },
          });
        });
    }
  );

  // Ensure ScrollTrigger recalculates positions after route/image layout
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });

  return mm;
}
