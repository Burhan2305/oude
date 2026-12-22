"use client";

import { Eye, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { QuickView } from "@/components/shop/QuickView";
import { Photo } from "@/components/ui/Photo";
import { genderLabel, type Product } from "@/content/products";
import { cart } from "@/lib/cart";
import { cn, pkr } from "@/lib/utils";

/** An editorial product plate: image first, details set like a caption, quick add underneath. */
export function Tile({ product: p, tall, dark, sizes }: { product: Product; tall?: boolean; dark?: boolean; sizes?: string }) {
  const [ml, setMl] = useState(p.sizes[0].ml);
  const [quick, setQuick] = useState(false);
  const price = p.sizes.find((s) => s.ml === ml)!.price;
  const out = p.stock === "Sold out";
  const muted = dark ? "text-taupe" : "text-umber";
  return (
    <article className="group flex h-full min-w-0 flex-col">
      <div className={cn("relative overflow-hidden bg-parchment", tall ? "aspect-[3/4]" : "aspect-[4/5]")}>
        <Link href={`/product/${p.slug}`} aria-label={p.name} className="block size-full">
          <Photo img={p.images[0]} sizes={sizes} className="transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-[1.07]" />
          <span className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 max-lg:hidden"><Photo img={p.images[1]} alt="" sizes={sizes} /></span>
        </Link>
        {(out || p.stock === "Low stock") && <span className="caps absolute top-3 left-3 bg-obsidian px-3 py-1.5 !text-[0.5625rem] text-ivory">{p.stock}</span>}
        <button type="button" aria-label={`Quick view ${p.name}`} onClick={() => setQuick(true)} className="absolute right-3 bottom-3 grid size-11 place-items-center bg-ivory text-ink transition-all duration-500 hover:bg-gold focus-visible:opacity-100 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"><Eye className="size-4" aria-hidden="true" /></button>
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <p className={cn("caps !text-[0.5625rem]", dark ? "text-gold" : "text-bronze")}>{genderLabel[p.gender]} · {p.family}</p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="display text-2xl"><Link href={`/product/${p.slug}`}>{p.name}</Link></h3>
          <p className="num text-sm">{pkr(price)}</p>
        </div>
        <p className={cn("mt-1 text-sm", muted)}>{p.short}</p>
        <div className="mt-auto flex items-stretch gap-2 pt-4">
          <div role="group" aria-label={`Size of ${p.name}`} className="flex">
            {p.sizes.map((s) => <button key={s.ml} type="button" aria-pressed={ml === s.ml} onClick={() => setMl(s.ml)} className={cn("num min-h-11 border border-current/20 px-3 text-xs whitespace-nowrap not-first:border-l-0", ml === s.ml && (dark ? "bg-ivory text-obsidian" : "bg-obsidian text-ivory"))}>{s.ml} ml</button>)}
          </div>
          <button type="button" disabled={out} onClick={() => cart.add(p, ml)} className={cn("caps flex min-h-11 flex-1 items-center justify-center gap-2 border border-current/20 px-2 !text-[0.5625rem] transition-colors disabled:opacity-45", dark ? "hover:bg-gold hover:text-obsidian" : "hover:bg-obsidian hover:text-ivory")}>
            {out ? "Sold out" : <><Plus className="size-3.5" aria-hidden="true" />Quick add<span className="sr-only"> {p.name}</span></>}
          </button>
        </div>
      </div>
      {quick && <QuickView product={p} onClose={() => setQuick(false)} />}
    </article>
  );
}
