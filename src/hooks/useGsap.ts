import { useEffect, type RefObject } from "react";
import { gsap } from "../animations/gsapConfig";

export function useGsap(
  callback: (el: HTMLElement) => void,
  ref: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      callback(el);
    }, el);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
