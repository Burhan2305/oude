"use client";

import { CartLines, Totals } from "@/components/cart/Lines";
import { BtnLink, TextLink } from "@/components/ui";
import { useStore } from "@/lib/cart";
import { useClient } from "@/lib/motion";

export function CartPage() {
  const { lines } = useStore();
  const ready = useClient();
  return (
    <section className="wrap py-14 lg:py-20">
      <h1 data-hero data-split className="display text-[clamp(3rem,1.5rem+5vw,6.5rem)]">Your <em>bag.</em></h1>
      {!ready ? (
        <p role="status" className="caps mt-12 animate-pulse">Opening your bag…</p>
      ) : !lines.length ? (
        <div className="mt-12 border-t border-ink/15 py-20 text-center">
          <h2 className="display text-4xl">Nothing here yet.</h2>
          <p className="mx-auto mt-3 max-w-sm text-umber">Your bag is empty. Start with a bestseller or let the guide choose with you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><BtnLink href="/shop">Explore collection</BtnLink><BtnLink href="/discover" variant="line">Find your scent</BtnLink></div>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 border-t border-ink/15 lg:col-span-7"><CartLines lines={lines} /><TextLink href="/shop">Continue shopping</TextLink></div>
          <aside aria-label="Order summary" className="h-fit bg-parchment p-6 sm:p-8 lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="display mb-5 text-3xl">Summary</h2>
            <Totals lines={lines} />
            <BtnLink href="/checkout" className="mt-6 w-full">Continue to checkout</BtnLink>
            <p className="mt-4 text-xs text-umber">Demonstration store. No payment is taken and no order is created.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
