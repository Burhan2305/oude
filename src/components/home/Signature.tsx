"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { TextLink } from "@/components/ui";
import { Photo } from "@/components/ui/Photo";
import { fromPrice, products } from "@/content/products";
import { gsap, motionAllowed, useMotion } from "@/lib/motion";
import { pkr } from "@/lib/utils";

const five = products.filter((p) => p.collections.includes("signature"));

/** With motion on, the section pins and scrolling slides the five across. Otherwise it swipes, with arrows. */
export function Signature() {
  const root = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);

  useMotion(root, () => {
    const q = gsap.utils.selector(root);
    const pin = q("[data-rail-pin]")[0] as HTMLElement;
    const track = q("[data-rail]")[0] as HTMLElement;
    const box = view.current!;
    const distance = () => Math.max(0, track.scrollWidth - box.clientWidth);
    const tl = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: { trigger: pin, pin, start: "top top", end: () => `+=${distance()}`, scrub: 0.6, invalidateOnRefresh: true, refreshPriority: 1 },
    });
    tl.to(track, { x: () => -distance() }, 0).fromTo(q("[data-rail-bar]"), { scaleX: 0 }, { scaleX: 1 }, 0).fromTo(q("[data-rail-photo]"), { xPercent: -6 }, { xPercent: 6 }, 0);

    // Keyboard users: scroll the page so a focused bottle slides into view.
    const onFocus = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest("article");
      const st = tl.scrollTrigger;
      if (!card || !st || !(e.target as HTMLElement).matches(":focus-visible")) return;
      box.scrollLeft = 0;
      const at = Math.min(1, Math.max(0, (card.offsetLeft - (box.clientWidth - card.offsetWidth) / 2) / (distance() || 1)));
      window.scrollTo({ top: st.start + at * (st.end - st.start) });
    };
    track.addEventListener("focusin", onFocus);
    return () => track.removeEventListener("focusin", onFocus);
  });

  const step = (dir: number) => {
    const el = view.current!;
    const card = el.querySelector("article");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? el.clientWidth) + 24), behavior: motionAllowed() ? "smooth" : "auto" });
  };
  const arrow = "grid size-12 place-items-center border border-ink/25 transition-colors hover:bg-obsidian hover:text-ivory";

  return (
    <section ref={root} aria-labelledby="signature-title" className="bg-parchment">
      <div data-rail-pin className="flex flex-col justify-center py-20 lg:py-28 [.motion_&]:h-svh [.motion_&]:min-h-[36rem] [.motion_&]:overflow-hidden [.motion_&]:pt-16 [.motion_&]:pb-0 lg:[.motion_&]:pt-20">
        <div className="wrap flex w-full flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="caps text-bronze">Signature Collection</p>
            <h2 id="signature-title" className="display mt-3 text-[clamp(2.25rem,1rem+3.6vw,4.5rem)]">The five we are <em>known by.</em></h2>
          </div>
          <div className="flex items-center gap-5">
            <TextLink href="/signature">View the collection</TextLink>
            <div className="flex gap-2 [.motion_&]:hidden">
              <button type="button" aria-label="Previous fragrance" onClick={() => step(-1)} className={arrow}><ArrowLeft className="size-4" aria-hidden="true" /></button>
              <button type="button" aria-label="Next fragrance" onClick={() => step(1)} className={arrow}><ArrowRight className="size-4" aria-hidden="true" /></button>
            </div>
          </div>
        </div>

        <div ref={view} className="relative mt-8 w-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [.motion_&]:snap-none [.motion_&]:overflow-hidden [&::-webkit-scrollbar]:hidden">
          <div data-rail className="flex w-max gap-6 px-[clamp(1.25rem,0.5rem+3vw,4rem)] lg:gap-10">
            {five.map((p, i) => (
              <article key={p.slug} className="w-[min(76vw,24rem)] shrink-0 snap-center lg:w-[min(38vw,32rem)]">
                <Link href={`/product/${p.slug}`} className="group block">
                  <div className="relative h-[clamp(16rem,48svh,32rem)] overflow-hidden bg-coal">
                    <div data-rail-photo className="absolute inset-y-0 -inset-x-[7%]"><Photo img={p.images[0]} sizes="(min-width: 64rem) 44vw, 90vw" className="transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-105" /></div>
                    <span aria-hidden="true" className="display num absolute top-3 left-4 text-4xl text-ivory italic [text-shadow:0_2px_16px_rgb(0_0_0/0.7)]">0{i + 1}</span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4"><h3 className="display text-2xl group-hover:italic lg:text-3xl">{p.name}</h3><p className="num shrink-0 text-sm">from {pkr(fromPrice(p))}</p></div>
                  <p className="mt-1 text-sm text-umber">{p.family} · {p.short}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="wrap mt-7 hidden w-full [.motion_&]:block"><div className="h-px bg-ink/15"><div data-rail-bar className="h-px origin-left bg-amber" /></div></div>
      </div>
    </section>
  );
}
