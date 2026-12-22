import { Tile } from "@/components/shop/Tile";
import { BtnLink, TextLink } from "@/components/ui";
import { Photo } from "@/components/ui/Photo";
import { bottle } from "@/content/images";
import { products } from "@/content/products";
import { cn } from "@/lib/utils";

export function AllFragrances() {
  return (
    <section aria-labelledby="all-title" className="wrap py-24 lg:py-36">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p data-reveal className="caps text-bronze">All {products.length} fragrances</p><h2 id="all-title" data-split className="display mt-4 text-[clamp(2.75rem,1rem+5vw,6rem)]">The whole <em>wardrobe.</em></h2></div>
        <div data-reveal><TextLink href="/shop">Search and filter</TextLink></div>
      </div>
      <div className="mt-14 grid grid-flow-row-dense gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => {
          // Two oversized plates break the rhythm; with twelve singles they close the four-column grid exactly.
          const big = i === 0 || i === 5;
          return (
            <div data-reveal key={p.slug} className={cn("min-w-0", big && "sm:col-span-2 lg:row-span-2", i === 5 && "lg:col-start-3")}>
              <Tile product={p} tall sizes={big ? "(min-width: 64rem) 46vw, 100vw" : "(min-width: 64rem) 23vw, (min-width: 40rem) 50vw, 100vw"} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function Campaign() {
  return (
    <section className="on-dark relative flex min-h-[88svh] items-end overflow-hidden bg-obsidian text-ivory">
      <div data-parallax className="absolute -inset-y-[9%] inset-x-0"><Photo img={bottle.ember} sizes="100vw" /></div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-obsidian/40" />
      <div className="relative w-full pb-14">
        <p data-slide aria-hidden="true" className="display text-[22vw] leading-[0.85] !whitespace-nowrap italic text-ivory/90">after dark</p>
        <div className="wrap mt-8 flex flex-wrap items-end justify-between gap-6">
          <div data-reveal><h2 className="display text-3xl sm:text-4xl">Rose Ember: the evening campaign.</h2><p className="mt-2 max-w-md text-parchment">A crimson rose for the hour when the lights go low.</p></div>
          <div data-reveal><BtnLink href="/product/rose-ember" variant="gold">Shop Rose Ember</BtnLink></div>
        </div>
      </div>
    </section>
  );
}
