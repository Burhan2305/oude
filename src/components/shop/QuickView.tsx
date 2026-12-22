"use client";

import { useEffect } from "react";
import { Buy } from "@/components/shop/Buy";
import { TextLink } from "@/components/ui";
import { Dialog } from "@/components/ui/Dialog";
import { Photo } from "@/components/ui/Photo";
import { genderLabel, type Product } from "@/content/products";
import { drawer } from "@/lib/cart";

export function QuickView({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const bag = drawer.use();
  // Adding opens the bag; the modal steps aside so the bag is reachable.
  useEffect(() => {
    if (bag) onClose();
  }, [bag, onClose]);
  return (
    <Dialog label={`Quick view: ${p.name}`} onClose={onClose}>
      <div className="grid md:grid-cols-2">
        <div className="h-64 md:h-auto md:min-h-[34rem]"><Photo img={p.images[0]} sizes="(min-width: 48rem) 31rem, 100vw" /></div>
        <div className="p-6 sm:p-9">
          <p className="caps text-bronze">{genderLabel[p.gender]} · {p.family}</p>
          <h2 className="display mt-2 text-4xl">{p.name}</h2>
          <p className="mt-3 text-sm text-umber">{p.short}</p>
          <dl className="mt-4 mb-6 space-y-1 text-sm">{([["Top", p.top], ["Heart", p.heart], ["Base", p.base]] as const).map(([k, v]) => <div key={k} className="flex gap-3"><dt className="caps w-14 shrink-0 pt-1 !text-[0.5625rem] text-umber">{k}</dt><dd>{v.join(", ")}</dd></div>)}</dl>
          <Buy product={p} idPrefix={`quick-${p.slug}`} />
          <TextLink href={`/product/${p.slug}`} className="mt-4">View full details</TextLink>
        </div>
      </div>
    </Dialog>
  );
}
