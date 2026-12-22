import { BtnLink, TextLink } from "@/components/ui";
import { Photo } from "@/components/ui/Photo";
import { bottle, scene } from "@/content/images";

/** A campaign spread rather than a banner: the bottle holds the right of the page, the line runs into it. */
export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-obsidian text-ivory">
      <div className="grid lg:min-h-[calc(100dvh-6.9rem)] lg:grid-cols-12">
        <div className="relative h-[48svh] min-h-80 sm:max-lg:h-[clamp(29rem,62svh,40rem)] lg:order-2 lg:col-span-7 lg:h-auto">
          <div data-bottle className="absolute inset-0 overflow-hidden"><Photo img={bottle.satin} priority sizes="(min-width: 64rem) 58vw, 100vw" /></div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/20 lg:bg-gradient-to-r lg:from-obsidian lg:via-obsidian/10 lg:to-transparent" />
          <p data-hero className="caps absolute top-6 right-6 text-right !text-[0.5625rem] text-parchment [text-shadow:0_0_8px_#000]">Campaign No. 06<br />Winter 2026</p>
          <div data-hero className="absolute right-6 bottom-6 border-l border-gold bg-obsidian/70 py-3 pr-5 pl-4 max-lg:hidden">
            <p className="display text-2xl italic">Amber Veil</p>
            <p className="caps !text-[0.5625rem] text-gold">Rose · Amber · Vanilla</p>
            <TextLink href="/product/amber-veil" className="!min-h-9">Discover it</TextLink>
          </div>
        </div>

        <div className="relative z-10 flex flex-col justify-center px-5 pb-14 sm:px-10 lg:order-1 lg:col-span-5 lg:py-8 lg:pl-16 max-lg:-mt-28">
          <p data-hero className="caps text-gold">OUDÉ · Maison de parfum, Pakistan</p>
          <h1 data-hero data-split className="display mt-4 lg:mt-6 text-[clamp(3rem,1.2rem+8vw,5.5rem)] leading-[0.94] lg:w-[135%] lg:text-[clamp(4rem,min(0.5rem+7.4vw,14vh),9.5rem)] [text-shadow:0_2px_40px_rgb(0_0_0/0.65)]">Leave a <em className="text-gold">lasting</em> impression.</h1>
          <p data-hero className="mt-5 max-w-sm lg:mt-7 text-lg text-parchment">Discover fragrances crafted to become part of your identity.</p>
          <div data-hero className="mt-6 flex lg:mt-9 flex-wrap items-center gap-x-8 gap-y-3">
            <BtnLink href="/shop" variant="gold">Explore collection</BtnLink>
            <TextLink href="/discover">Find your scent</TextLink>
          </div>
          <div data-hero className="mt-8 flex items-end gap-5 max-lg:hidden">
            <div className="h-24 w-20 shrink-0 overflow-hidden"><Photo img={scene.pour} sizes="7rem" priority /></div>
            <p className="max-w-52 pb-1 text-sm text-taupe">Composed in small batches. Worn for a lifetime of evenings.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
