import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Buy } from "@/components/shop/Buy";
import { Gallery } from "@/components/shop/Gallery";
import { Tile } from "@/components/shop/Tile";
import { genderLabel, getProduct, products, related } from "@/content/products";
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from "@/content/site";
import { pkr } from "@/lib/utils";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.short } : {};
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const pyramid = [["Top", "The first minutes", p.top], ["Heart", "The following hours", p.heart], ["Base", "What stays", p.base]] as const;
  return (
    <>
      <div className="wrap pt-6">
        <nav aria-label="Breadcrumb" className="caps flex flex-wrap items-center gap-2 !text-[0.625rem] text-umber"><Link href="/shop" className="link-draw inline-flex min-h-11 items-center">Shop</Link><span aria-hidden="true">/</span><Link href={`/${p.gender}`} className="link-draw inline-flex min-h-11 items-center">{genderLabel[p.gender]}</Link><span aria-hidden="true">/</span><span aria-current="page">{p.name}</span></nav>
      </div>
      <section className="wrap grid gap-10 py-8 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-7"><Gallery product={p} /></div>
        <div className="min-w-0 lg:col-span-5 lg:py-6">
          <p data-hero className="caps text-bronze">{genderLabel[p.gender]} · {p.family}{p.collections.includes("oud") ? " · Oud Collection" : ""}</p>
          <h1 data-hero data-split className="display mt-4 text-[clamp(3rem,1.5rem+4.5vw,6rem)]">{p.name}</h1>
          <p data-hero className="mt-5 text-lg text-umber">{p.description}</p>
          <p data-hero className="mt-3 text-sm">Intensity: {p.intensity}. Suited to {p.occasions.join(", ").toLowerCase()}.</p>
          <div className="mt-8 border-t border-ink/15 pt-6"><Buy product={p} idPrefix="pdp" /></div>
          <dl className="mt-8 border-t border-ink/15">
            {([["Delivery (demo)", `${pkr(SHIPPING_FEE)} nationwide, free above ${pkr(FREE_SHIPPING_FROM)}. Illustrative 2 to 5 working days.`], ["Returns (demo policy)", "Unopened bottles within 7 days. Opened fragrance cannot be returned."], ["Payment", "Demonstration only. Cash on delivery or WhatsApp enquiry; no card payments."]] as const).map(([t, d]) => (
              <div key={t} className="grid gap-1 border-b border-ink/15 py-4 sm:grid-cols-[10rem_1fr]"><dt className="caps">{t}</dt><dd className="text-sm text-umber">{d}</dd></div>
            ))}
          </dl>
          <Link href="/shipping-returns" className="caps link-draw mt-4 inline-flex min-h-11 items-center">Shipping and returns</Link>
        </div>
      </section>

      <section aria-labelledby="pyramid" className="on-dark bg-obsidian py-20 text-ivory lg:py-28">
        <div className="wrap">
          <h2 id="pyramid" data-split className="display text-[clamp(2.5rem,1.2rem+4vw,5rem)]">The <em className="text-gold">composition.</em></h2>
          <ol className="mt-12 grid gap-px bg-ivory/15 md:grid-cols-3">
            {pyramid.map(([tier, when, notes]) => (
              <li data-reveal key={tier} className="bg-obsidian py-8 md:px-8"><p className="caps text-gold">{tier} notes</p><p className="mt-1 text-sm text-taupe">{when}</p><ul className="mt-6 space-y-1">{notes.map((n) => <li key={n} className="display text-3xl">{n}</li>)}</ul></li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="related" className="wrap py-20 lg:py-28">
        <h2 id="related" data-split className="display text-[clamp(2.25rem,1.2rem+3.5vw,4.5rem)]">You may also <em>remember.</em></h2>
        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{related(p).map((r) => <div data-reveal key={r.slug} className="min-w-0"><Tile product={r} tall /></div>)}</div>
      </section>
    </>
  );
}
