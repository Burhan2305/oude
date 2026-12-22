"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import type { Product } from "@/content/products";
import { cn } from "@/lib/utils";

export function Gallery({ product }: { product: Product }) {
  const views = [
    { img: product.images[0], zoom: false, name: "Bottle" },
    { img: product.images[0], zoom: true, name: "Detail" },
    { img: product.images[1], zoom: false, name: "Mood" },
    { img: product.images[2], zoom: false, name: "Setting" },
  ];
  const [at, setAt] = useState(0);
  const view = views[at];
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-w-0">
        <div data-bottle className="relative aspect-[4/5] max-h-[80svh] w-full overflow-hidden bg-coal">
          <AnimatePresence initial={false}>
            <motion.div key={at} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
              <Photo img={view.img} zoom={view.zoom} priority={at === 0} sizes="(min-width: 64rem) 55vw, 100vw" alt={`${product.name}: ${view.name.toLowerCase()} view`} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div role="group" aria-label="Gallery views" className="mt-3 grid grid-cols-4 gap-3">
          {views.map((v, i) => (
            <button key={v.name} type="button" aria-pressed={i === at} aria-label={`Show ${v.name.toLowerCase()} view`} onClick={() => setAt(i)} className={cn("relative aspect-square min-w-0 overflow-hidden border transition-[border-color,opacity]", i === at ? "border-ink" : "border-transparent opacity-65 hover:opacity-100")}>
              <Photo img={v.img} zoom={v.zoom} sizes="12vw" alt="" />
            </button>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
