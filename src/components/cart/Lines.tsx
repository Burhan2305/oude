"use client";

import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { getProduct, priceOf } from "@/content/products";
import { FREE_SHIPPING_FROM } from "@/content/site";
import { cart, totals, type Line } from "@/lib/cart";
import { pkr } from "@/lib/utils";

export function Quantity({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  const b = "grid size-11 place-items-center hover:bg-ink/5 disabled:opacity-35";
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-current/25">
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)} className={b}><Minus className="size-3.5" aria-hidden="true" /></button>
      <output aria-live="polite" className="num w-8 text-center text-sm">{value}</output>
      <button type="button" aria-label="Increase quantity" disabled={value >= 10} onClick={() => onChange(value + 1)} className={b}><Plus className="size-3.5" aria-hidden="true" /></button>
    </div>
  );
}

export function CartLines({ lines, onNavigate }: { lines: Line[]; onNavigate?: () => void }) {
  return (
    <ul className="divide-y divide-ink/12">
      {lines.map((l) => {
        const p = getProduct(l.slug)!;
        const unit = priceOf(p, l.ml)!;
        return (
          <li key={`${l.slug}-${l.ml}`} className="flex gap-4 py-5">
            <Link href={`/product/${p.slug}`} onClick={onNavigate} tabIndex={-1} aria-hidden="true" className="h-28 w-22 shrink-0 overflow-hidden bg-parchment"><Photo img={p.images[0]} sizes="6rem" /></Link>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-x-4">
                <Link href={`/product/${p.slug}`} onClick={onNavigate} className="display text-xl">{p.name}</Link>
                <p className="num text-sm">{pkr(unit * l.qty)}</p>
              </div>
              <label className="mt-1 flex items-center gap-2 text-sm text-umber">Size
                <select aria-label={`Size of ${p.name}`} value={l.ml} onChange={(e) => cart.setSize(l.slug, l.ml, Number(e.target.value))} className="min-h-9 border border-ink/20 bg-transparent px-2 text-sm text-ink">
                  {p.sizes.map((s) => <option key={s.ml} value={s.ml}>{s.ml} ml · {pkr(s.price)}</option>)}
                </select>
              </label>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <Quantity label={`Quantity of ${p.name}`} value={l.qty} onChange={(v) => cart.setQty(l.slug, l.ml, v)} />
                <button type="button" onClick={() => cart.remove(l.slug, l.ml)} className="caps link-draw min-h-11">Remove<span className="sr-only"> {p.name} {l.ml} ml</span></button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Totals({ lines }: { lines: Line[] }) {
  const t = totals(lines);
  const left = FREE_SHIPPING_FROM - t.subtotal;
  return (
    <div>
      <p className="text-sm">{left > 0 ? `${pkr(left)} away from complimentary delivery.` : "Your selection includes complimentary delivery."}</p>
      <div aria-hidden="true" className="mt-2 h-px bg-ink/15"><div className="h-px bg-amber transition-[width] duration-700" style={{ width: `${Math.min(100, (t.subtotal / FREE_SHIPPING_FROM) * 100)}%` }} /></div>
      <dl className="num mt-5 grid grid-cols-2 gap-y-1.5 text-sm">
        <dt>Subtotal</dt><dd className="text-right">{pkr(t.subtotal)}</dd>
        <dt>Delivery</dt><dd className="text-right">{t.shipping ? pkr(t.shipping) : "Complimentary"}</dd>
        <dt className="mt-2 border-t border-ink/15 pt-3 text-base">Total</dt><dd className="display mt-2 border-t border-ink/15 pt-3 text-right text-2xl">{pkr(t.total)}</dd>
      </dl>
    </div>
  );
}
