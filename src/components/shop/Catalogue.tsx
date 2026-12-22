"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { search } from "@/components/layout/Header";
import { Tile } from "@/components/shop/Tile";
import { Btn } from "@/components/ui";
import { families, fromPrice, products, type Product } from "@/content/products";
import { cn, pkr } from "@/lib/utils";

export const categories = { all: "All", men: "Men", women: "Women", unisex: "Unisex", oud: "Oud Collection", signature: "Signature" } as const;
export type Category = keyof typeof categories;

export const inCategory = (p: Product, c: Category) => c === "all" || (c === "oud" || c === "signature" ? p.collections.includes(c) : p.gender === c);
const MIN = 6000;
const MAX = 25000;
const sorts = { featured: "Featured", low: "Price: low to high", high: "Price: high to low", new: "Newest" } as const;
type Sort = keyof typeof sorts;

function Grid({ preset }: { preset: Category }) {
  const params = useSearchParams();
  const urlQ = params.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  const [category, setCategory] = useState<Category>(preset);
  const [picked, setPicked] = useState<string[]>([]);
  const [max, setMax] = useState(MAX);
  const [best, setBest] = useState(params.get("best") === "1");
  const [stock, setStock] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");
  const [panel, setPanel] = useState(false);
  // A new header search while already on this page replaces the query.
  const [seen, setSeen] = useState(urlQ);
  if (seen !== urlQ) {
    setSeen(urlQ);
    setQ(urlQ);
  }

  const matches = q.trim() ? new Set(search(q).map((p) => p.slug)) : null;
  const list = products
    .filter((p) => (!matches || matches.has(p.slug)) && inCategory(p, category) && (!picked.length || picked.includes(p.family)) && fromPrice(p) <= max && (!best || p.bestseller) && (!stock || p.stock !== "Sold out"))
    .sort((a, b) => (sort === "low" ? fromPrice(a) - fromPrice(b) : sort === "high" ? fromPrice(b) - fromPrice(a) : sort === "new" ? b.released.localeCompare(a.released) : Number(b.bestseller) - Number(a.bestseller)));
  const active = picked.length + (max < MAX ? 1 : 0) + (best ? 1 : 0) + (stock ? 1 : 0) + (q.trim() ? 1 : 0) + (category !== preset ? 1 : 0);
  const clear = () => { setQ(""); setCategory(preset); setPicked([]); setMax(MAX); setBest(false); setStock(false); };
  const chip = (on: boolean) => cn("caps min-h-11 border px-4 whitespace-nowrap transition-colors", on ? "border-obsidian bg-obsidian text-ivory" : "border-ink/20 hover:border-ink");

  return (
    <MotionConfig reducedMotion="user">
      <section aria-label="Fragrances" className="wrap py-10 lg:py-14">
        <div role="group" aria-label="Category" className="relative -mx-1 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
          {(Object.keys(categories) as Category[]).map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={chip(category === c)}>{categories[c]}</button>)}
        </div>
        <div className="mt-5 flex flex-wrap items-end gap-3 border-b border-ink/15 pb-5">
          <div className="relative min-w-52 flex-1"><Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-umber" aria-hidden="true" /><input type="search" aria-label="Search fragrances" placeholder="Search name or note" value={q} onChange={(e) => setQ(e.target.value)} className="field !pl-7" /></div>
          <button type="button" aria-expanded={panel} aria-controls="filters" onClick={() => setPanel(!panel)} className={cn(chip(panel), "flex items-center gap-2")}><SlidersHorizontal className="size-4" aria-hidden="true" />Filters{active > 0 && <span className="num">({active})</span>}</button>
          <label className="flex items-center gap-3"><span className="caps">Sort</span><select aria-label="Sort fragrances" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field !w-48">{(Object.keys(sorts) as Sort[]).map((s) => <option key={s} value={s}>{sorts[s]}</option>)}</select></label>
        </div>
        <div id="filters" hidden={!panel} className="grid gap-8 border-b border-ink/15 py-6 md:grid-cols-[1.4fr_1fr_auto]">
          <fieldset><legend className="caps mb-3">Fragrance family</legend><div className="flex flex-wrap gap-2">{families.map((f) => <button key={f} type="button" aria-pressed={picked.includes(f)} onClick={() => setPicked(picked.includes(f) ? picked.filter((x) => x !== f) : [...picked, f])} className={chip(picked.includes(f))}>{f}</button>)}</div></fieldset>
          <div><label htmlFor="price" className="caps">Price up to</label><p className="display num mt-2 text-2xl">{pkr(max)}</p><input id="price" type="range" min={MIN} max={MAX} step={500} value={max} onChange={(e) => setMax(Number(e.target.value))} className="mt-2 w-full accent-[#8e4a17]" /><p className="text-xs text-umber">Compared on the smallest bottle.</p></div>
          <fieldset className="space-y-1"><legend className="caps mb-2">Show</legend>{([["Bestsellers only", best, setBest], ["Available only", stock, setStock]] as const).map(([l, v, set]) => <label key={l} className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} className="size-4 accent-[#0c0a09]" />{l}</label>)}</fieldset>
        </div>
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-3">
          <p role="status" className="caps">{list.length} {list.length === 1 ? "fragrance" : "fragrances"}</p>
          {active > 0 && <button type="button" onClick={clear} className="caps link-draw flex min-h-11 items-center gap-2"><X className="size-3.5" aria-hidden="true" />Clear filters</button>}
        </div>
        {list.length === 0 ? (
          <div className="border border-dashed border-ink/25 px-6 py-24 text-center"><h2 className="display text-4xl">Nothing matches yet.</h2><p className="mx-auto mt-3 max-w-sm text-umber">Widen the price, remove a family or try another note.</p><Btn className="mt-7" onClick={clear}>Clear filters</Btn></div>
        ) : (
          <ul className="grid grid-cols-1 gap-x-6 gap-y-14 pb-8 min-[36rem]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p) => <motion.li key={p.slug} layout="position" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="min-w-0"><Tile product={p} tall /></motion.li>)}
            </AnimatePresence>
          </ul>
        )}
      </section>
    </MotionConfig>
  );
}

function Skeleton() {
  return <div role="status" aria-label="Loading fragrances" className="wrap grid gap-6 py-24 sm:grid-cols-2 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[3/4] animate-pulse bg-parchment" />)}</div>;
}

export function Catalogue({ preset = "all" }: { preset?: Category }) {
  return <Suspense fallback={<Skeleton />}><Grid preset={preset} /></Suspense>;
}
