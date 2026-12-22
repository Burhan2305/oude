"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useMotion } from "@/lib/motion";

/**
 * data-bottle: cinematic hero reveal. data-split: headline rises line by line. data-hero: entrance fade.
 * data-reveal: fades up on entry. data-mask: image wipes open. data-parallax: drifts against scroll.
 * data-slide: oversized type travels sideways.
 */
export function PageMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useMotion(root, () => {
    const q = gsap.utils.toArray<HTMLElement>;
    q("[data-bottle]").forEach((el) => {
      const img = el.querySelector("img");
      gsap.set(el, { visibility: "visible" });
      gsap.timeline()
        .fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.7, ease: "power4.inOut" })
        .fromTo(img, { scale: 1.35, filter: "brightness(0.25)" }, { scale: 1.04, filter: "brightness(1)", duration: 2.4, ease: "power2.out" }, 0.25);
    });
    q("[data-split]").forEach((el) => {
      gsap.set(el, { visibility: "visible" });
      const hero = el.hasAttribute("data-hero");
      SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "pb-[0.14em] -mb-[0.14em]", autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, { yPercent: 118, duration: 1.4, stagger: 0.13, delay: hero ? 0.55 : 0, ease: "power4.out", scrollTrigger: hero ? undefined : { trigger: el, start: "top 90%", once: true } }),
      });
    });
    const hero = q("[data-hero]:not([data-split])");
    if (hero.length) gsap.fromTo(hero, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, stagger: 0.14, delay: 1 });
    const items = q("[data-reveal]");
    gsap.set(items, { autoAlpha: 0, y: 34 });
    ScrollTrigger.batch(items, { start: "top 93%", once: true, onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.1 }) });
    q("[data-mask]").forEach((el) => {
      gsap.set(el, { visibility: "visible" });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      tl.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.5, ease: "power4.inOut" });
      const img = el.querySelector("img");
      if (img) tl.from(img, { scale: 1.2, duration: 1.8 }, 0.1);
    });
    q("[data-parallax]").forEach((el) => gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el.parentElement!, start: "top bottom", end: "bottom top", scrub: true } }));
    q("[data-slide]").forEach((el) => gsap.fromTo(el, { xPercent: 4 }, { xPercent: -14, ease: "none", scrollTrigger: { trigger: el.parentElement!, start: "top bottom", end: "bottom top", scrub: 0.6 } }));
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [path]);
  return <div ref={root} key={path} className="page-enter">{children}</div>;
}
