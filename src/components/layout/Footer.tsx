"use client";

import { Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { motionAllowed, useClient } from "@/lib/motion";

function MotionToggle() {
  const client = useClient();
  const on = client && motionAllowed();
  return <button type="button" aria-pressed={on} onClick={() => { const u = new URL(location.href); u.searchParams.set("motion", on ? "off" : "on"); location.assign(u.toString()); }} className="caps min-h-11 hover:text-gold">Animations: {on ? "On" : "Off"}</button>;
}

const columns: [string, [string, string][]][] = [
  ["Collections", [["/shop", "Shop all"], ["/men", "For Him"], ["/women", "For Her"], ["/unisex", "Unisex"], ["/oud", "The Oud Collection"], ["/signature", "Signature Collection"]]],
  ["Customer care", [["/contact", "Contact us"], ["/faq", "FAQ"], ["/shipping-returns#shipping", "Shipping information"], ["/shipping-returns#returns", "Returns policy"], ["/account", "Your account"], ["/discover", "Scent guide"]]],
];

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-obsidian text-ivory">
      <div className="wrap py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div className="max-w-sm">
            <p className="display text-3xl italic">{site.line}</p>
            <p className="mt-4 text-sm text-taupe">OUDÉ is a fictional Pakistani fragrance house, created as a design demonstration.</p>
            <ul className="mt-6 flex gap-2">{([[Instagram, "Instagram"], [Facebook, "Facebook"], [Youtube, "YouTube"]] as const).map(([Icon, n]) => <li key={n}><Link href="/contact#social" aria-label={`${n} (see demo social note)`} className="grid size-11 place-items-center border border-ivory/20 hover:border-gold hover:text-gold"><Icon className="size-4" aria-hidden="true" /></Link></li>)}</ul>
          </div>
          {columns.map(([t, links]) => <nav key={t} aria-label={t}><h2 className="caps text-gold">{t}</h2><ul className="mt-4">{links.map(([h, l]) => <li key={h}><Link href={h} className="inline-block py-1.5 text-sm text-parchment hover:text-gold">{l}</Link></li>)}</ul></nav>)}
          <div>
            <h2 className="caps text-gold">Contact (demo)</h2>
            <address className="mt-4 space-y-2 text-sm text-parchment not-italic"><p>{site.address}</p><p className="break-all">{site.email}</p><p>{site.phone}</p><p className="text-taupe">These details are fictional.</p></address>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="display pointer-events-none text-center text-[25vw] leading-[0.78] tracking-[0.08em] text-ivory/[0.06] select-none">OUDÉ</p>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 py-5 text-xs text-taupe">
        <p>© {new Date().getFullYear()} BURHAN. All rights reserved. Concept website: products, prices and details are fictional. Photography: Unsplash.</p>
        <MotionToggle />
      </div>
    </footer>
  );
}
