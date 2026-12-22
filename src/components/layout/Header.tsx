"use client";

import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { bottle, scene } from "@/content/images";
import { fromPrice, genderLabel, products } from "@/content/products";
import { drawer, totals, useStore } from "@/lib/cart";
import { cn, pkr } from "@/lib/utils";

const nav = [["/men", "Men"], ["/women", "Women"], ["/unisex", "Unisex"], ["/our-story", "Our Story"]] as const;
const discover = [["/shop", "Shop all fragrances"], ["/discover", "Find your scent"], ["/oud", "The Oud Collection"], ["/signature", "Signature Collection"]] as const;

export const search = (q: string) => {
  const n = q.trim().toLowerCase();
  return n ? products.filter((p) => [p.name, p.family, genderLabel[p.gender], p.short, ...p.top, ...p.heart, ...p.base].join(" ").toLowerCase().includes(n)) : [];
};

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const found = search(q);
  return (
    <motion.div role="dialog" aria-label="Search fragrances" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="on-dark absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-ivory/10 bg-obsidian text-ivory shadow-2xl">
      <div className="wrap py-8">
        <form role="search" onSubmit={(e) => { e.preventDefault(); onClose(); router.push(`/shop?q=${encodeURIComponent(q.trim())}`); }} className="flex items-end gap-4">
          <label htmlFor="site-search" className="sr-only">Search by name, note or family</label>
          <input id="site-search" autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a name, note or family" className="field display !border-ivory/30 !text-2xl sm:!text-4xl" />
          <button type="submit" className="caps min-h-12 shrink-0 border border-ivory/40 px-5">Search</button>
        </form>
        {!q.trim() && (
          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-taupe">Try:{["Oud", "Rose", "Saffron", "Fresh"].map((s) => <button key={s} type="button" onClick={() => setQ(s)} className="caps min-h-10 border border-ivory/20 px-4 text-ivory hover:border-gold">{s}</button>)}</p>
        )}
        {q.trim() && (
          <div aria-live="polite">
            <p className="caps mt-6 text-taupe">{found.length} {found.length === 1 ? "fragrance" : "fragrances"}</p>
            {found.length === 0 && <p className="mt-3 text-parchment">Nothing matches “{q}”. Try a note such as amber or vanilla.</p>}
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {found.slice(0, 6).map((p) => (
                <li key={p.slug}><Link href={`/product/${p.slug}`} onClick={onClose} className="group flex items-center gap-4 border-b border-ivory/10 py-3"><span className="h-20 w-16 shrink-0 overflow-hidden"><Photo img={p.images[0]} sizes="4rem" /></span><span><span className="display block text-xl group-hover:text-gold">{p.name}</span><span className="text-sm text-taupe">{p.family} · from {pkr(fromPrice(p))}</span></span></Link></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function Header() {
  const path = usePathname();
  const lines = useStore().lines;
  const { count } = totals(lines);
  // Panels remember the page they were opened on, so navigating closes them without an effect.
  const [panel, setPanel] = useState<{ kind: "menu" | "search" | "discover"; at: string } | null>(null);
  const open = panel && panel.at === path ? panel.kind : null;
  const toggle = (kind: "menu" | "search" | "discover") => setPanel(open === kind ? null : { kind, at: path });
  const close = () => setPanel(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    if (open !== "discover") {
      document.body.classList.add("locked");
      main?.setAttribute("inert", "");
    }
    const key = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    const away = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setPanel(null);
    window.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    return () => {
      document.body.classList.remove("locked");
      main?.removeAttribute("inert");
      window.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", away);
    };
  }, [open]);

  const icon = "relative grid size-11 place-items-center hover:text-gold";
  return (
    <MotionConfig reducedMotion="user">
      <header ref={ref} className="on-dark sticky top-0 z-50 bg-obsidian text-ivory">
        <p className="caps border-b border-ivory/10 py-1.5 text-center !text-[0.5625rem] text-gold">Concept store · fictional fragrances · no real orders or payments</p>
        <div className="wrap flex h-16 items-center lg:h-20">
          <button type="button" aria-label={open === "menu" ? "Close menu" : "Open menu"} aria-expanded={open === "menu"} onClick={() => toggle("menu")} className={cn(icon, "-ml-3 lg:hidden")}>{open === "menu" ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}</button>
          <nav aria-label="Main" className="flex-1 max-lg:hidden">
            <ul className="flex items-center gap-7">
              <li><button type="button" aria-expanded={open === "discover"} aria-controls="discover-menu" onClick={() => toggle("discover")} className="caps flex min-h-11 items-center gap-1.5 hover:text-gold">Discover<ChevronDown className={cn("size-3.5 transition-transform", open === "discover" && "rotate-180")} aria-hidden="true" /></button></li>
              {nav.map(([h, l]) => <li key={h}><Link href={h} aria-current={path === h ? "page" : undefined} className={cn("caps link-draw inline-flex min-h-11 items-center !bg-[length:0_1px] hover:!bg-[length:100%_1px] hover:text-gold", path === h && "!bg-[length:100%_1px] text-gold")}>{l}</Link></li>)}
            </ul>
          </nav>
          <Link href="/" onClick={close} aria-label="OUDÉ home" className="display pl-2 text-[1.65rem] tracking-[0.34em] max-lg:flex-1 max-lg:text-center max-sm:pl-8 sm:max-lg:pl-24 lg:text-[2rem]">OUDÉ</Link>
          <div className="flex items-center justify-end lg:flex-1">
            <button type="button" aria-label="Search" aria-expanded={open === "search"} onClick={() => toggle("search")} className={icon}><Search className="size-[1.15rem]" aria-hidden="true" /></button>
            <Link href="/account" aria-label="Account" onClick={close} className={cn(icon, "max-sm:hidden")}><User className="size-[1.15rem]" aria-hidden="true" /></Link>
            <button type="button" aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`} onClick={() => { close(); drawer.set(true); }} className={cn(icon, "-mr-3")}>
              <ShoppingBag className="size-[1.15rem]" aria-hidden="true" />
              {count > 0 && <span key={count} className="bump num absolute top-1 right-0.5 grid h-[1.05rem] min-w-[1.05rem] place-items-center rounded-full bg-gold px-1 text-[0.625rem] font-medium text-obsidian">{count}</span>}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open === "discover" && (
            <motion.div id="discover-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute inset-x-0 top-full border-t border-ivory/10 bg-obsidian">
              <div className="wrap grid grid-cols-[1fr_16rem_16rem] gap-8 py-10">
                <ul>{discover.map(([h, l]) => <li key={h}><Link href={h} onClick={close} className="display block py-2 text-3xl hover:text-gold hover:italic">{l}</Link></li>)}</ul>
                {[[scene.pour, "/our-story", "The art of fragrance"], [bottle.satin, "/discover", "Take the scent guide"]].map(([img, href, label]) => (
                  <Link key={label as string} href={href as string} onClick={close} className="group block"><span className="block h-44 overflow-hidden"><Photo img={img as typeof bottle.satin} sizes="16rem" className="transition-transform duration-1000 group-hover:scale-105" /></span><span className="caps mt-3 block text-gold">{label as string}</span></Link>
                ))}
              </div>
            </motion.div>
          )}
          {open === "search" && <SearchPanel key="search" onClose={close} />}
          {open === "menu" && (
            <motion.nav key="menu" aria-label="Mobile" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="absolute inset-x-0 top-full h-[calc(100dvh-5.75rem)] overflow-y-auto bg-obsidian px-6 pt-4 pb-16 lg:hidden">
              <ul>{[["/shop", "Discover"], ...nav].map(([h, l]) => <li key={h} className="border-b border-ivory/10"><Link href={h} onClick={close} className="display block py-4 text-3xl">{l}</Link></li>)}</ul>
              <ul className="mt-6 grid grid-cols-2 gap-x-4">{[["/discover", "Find your scent"], ["/oud", "Oud Collection"], ["/signature", "Signature"], ["/account", "Account"], ["/cart", "Shopping bag"], ["/contact", "Contact"], ["/faq", "FAQ"], ["/shipping-returns", "Shipping"]].map(([h, l]) => <li key={h}><Link href={h} onClick={close} className="caps flex min-h-12 items-center text-gold">{l}</Link></li>)}</ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
