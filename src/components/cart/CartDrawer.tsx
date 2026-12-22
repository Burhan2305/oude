"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { CartLines, Totals } from "@/components/cart/Lines";
import { BtnLink } from "@/components/ui";
import { drawer, totals, useStore } from "@/lib/cart";

function Panel() {
  const lines = useStore().lines;
  const ref = useRef<HTMLDivElement>(null);
  const close = () => drawer.set(false);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const others = ["main", "header", "footer"].map((s) => document.querySelector(s)).filter(Boolean) as Element[];
    others.forEach((e) => e.setAttribute("inert", ""));
    document.body.classList.add("locked");
    ref.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && drawer.set(false);
    window.addEventListener("keydown", key);
    return () => {
      others.forEach((e) => e.removeAttribute("inert"));
      document.body.classList.remove("locked");
      window.removeEventListener("keydown", key);
      opener?.focus?.();
    };
  }, []);
  const { count } = totals(lines);
  return (
    <motion.div className="fixed inset-0 z-[70]" initial="out" animate="in" exit="out">
      <motion.button type="button" aria-label="Close shopping bag" tabIndex={-1} onClick={close} variants={{ in: { opacity: 1 }, out: { opacity: 0 } }} className="absolute inset-0 bg-obsidian/65" />
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Shopping bag" variants={{ in: { x: 0 }, out: { x: "100%" } }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-y-0 right-0 flex w-full max-w-[29rem] flex-col bg-ivory text-ink outline-none">
        <div className="flex items-center justify-between border-b border-ink/12 px-5 py-3">
          <h2 className="display text-2xl">Your bag <span className="num text-base text-umber">({count})</span></h2>
          <button type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center"><X className="size-5" aria-hidden="true" /></button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <p className="display text-3xl">Your bag is empty.</p>
            <p className="text-umber">Begin with a bestseller, or let the scent guide choose with you.</p>
            <BtnLink href="/shop">Explore collection</BtnLink>
            <BtnLink href="/discover" variant="line">Find your scent</BtnLink>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5"><CartLines lines={lines} onNavigate={close} /></div>
            <div className="border-t border-ink/12 px-5 py-5">
              <Totals lines={lines} />
              <div className="mt-4 grid grid-cols-2 gap-2"><BtnLink href="/cart" variant="line" className="!px-3">View bag</BtnLink><BtnLink href="/checkout" className="!px-3">Checkout</BtnLink></div>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export function CartDrawer() {
  const open = drawer.use();
  const path = usePathname();
  useEffect(() => drawer.set(false), [path]);
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{open && <Panel key="bag" />}</AnimatePresence>
    </MotionConfig>
  );
}
