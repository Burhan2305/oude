"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Quantity } from "@/components/cart/Lines";
import { Btn } from "@/components/ui";
import type { Product } from "@/content/products";
import { cart } from "@/lib/cart";
import { cn, pkr } from "@/lib/utils";

export function SizePicker({ product, value, onChange, name }: { product: Product; value: number; onChange: (ml: number) => void; name: string }) {
  return (
    <fieldset>
      <legend className="caps opacity-70">Bottle size</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {product.sizes.map((s) => (
          <label key={s.ml} className={cn("cursor-pointer border px-5 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-bronze", value === s.ml ? "border-obsidian bg-obsidian text-ivory" : "border-ink/20 hover:border-ink")}>
            <input type="radio" name={name} value={s.ml} checked={value === s.ml} onChange={() => onChange(s.ml)} className="sr-only" />
            <span className="block text-sm">{s.ml} ml</span>
            <span className="num block text-xs opacity-75">{pkr(s.price)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Size, quantity and add to bag, used by the product page and quick view. */
export function Buy({ product, idPrefix }: { product: Product; idPrefix: string }) {
  const [ml, setMl] = useState(product.sizes[0].ml);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2200);
    return () => clearTimeout(t);
  }, [added]);
  const price = product.sizes.find((s) => s.ml === ml)!.price;
  const out = product.stock === "Sold out";
  return (
    <div className="space-y-6">
      <p className="display num text-3xl" aria-live="polite">{pkr(price)}</p>
      <SizePicker product={product} value={ml} onChange={setMl} name={`${idPrefix}-size`} />
      <div className="flex flex-wrap items-stretch gap-3">
        <Quantity label="Quantity" value={qty} onChange={setQty} />
        <Btn className="min-w-48 flex-1" disabled={out} onClick={() => { cart.add(product, ml, qty); setAdded(true); }}>
          {out ? "Sold out" : added ? <><Check className="size-4" aria-hidden="true" />Added to bag</> : "Add to cart"}
        </Btn>
      </div>
      <p className={cn("flex items-center gap-2.5 text-sm", out ? "text-alert" : product.stock === "Low stock" ? "text-amber" : "text-umber")}><span aria-hidden="true" className="size-1.5 rounded-full bg-current" />{product.stock} (demo)</p>
    </div>
  );
}
