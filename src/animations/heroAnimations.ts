import { gsap } from "./gsapConfig";

export function initHeroAnimations(container: HTMLElement) {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced) return;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from(container.querySelectorAll("[data-hero-reveal]"), {
    y: 28,
    opacity: 0,
    duration: 0.75,
    stagger: 0.1,
    clearProps: "transform",
  }).from(
    container.querySelectorAll("[data-hero-media]"),
    {
      scale: 1.06,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      clearProps: "transform",
    },
    "-=0.55"
  );

  return tl;
}
