import type { Metadata } from "next";
import { BtnLink } from "@/components/ui";
import { Banner } from "@/components/ui/Banner";
import { Photo } from "@/components/ui/Photo";
import { bottle, noteImg, scene } from "@/content/images";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Our story" };

const chapters = [
  ["The memory", "Smoke from a bakhoor burner on the evening before Eid. Rose water at a wedding door. A grandfather's attar, kept in glass smaller than a thumb. OUDÉ is a fictional house built on memories like these.", noteImg.oud],
  ["The studio", "We imagine a small Lahore studio where each composition is weighed by hand, rested for weeks and tried on skin before it earns a name.", scene.hand],
  ["The materials", "Saffron, rose, sandalwood and resins sit beside modern aroma molecules. We say which is which, and our musks are synthetic.", scene.apothecary],
  ["The bottle", "Heavy glass, quiet labels, nothing that competes with what is inside. The object should look at home for a decade.", bottle.mirror],
] as const;

export default function Page() {
  return (
    <>
      <Banner label="Our story" title="Identity, in" em="liquid form." text="Fragrance is an expression of identity. This is the idea the whole house is built around." img={scene.rows} />
      <section className="wrap py-24 text-center lg:py-32">
        <p data-split className="display mx-auto max-w-4xl text-[clamp(2rem,1rem+3.6vw,4.25rem)] leading-tight">We make perfume for the moment someone leaves the room, <em>and stays in it.</em></p>
        <p data-reveal className="caps mt-8 text-umber">A fictional brand story, written for this portfolio demonstration</p>
      </section>
      <div className="wrap space-y-24 pb-24 lg:space-y-36 lg:pb-36">
        {chapters.map(([title, text, img], i) => (
          <section key={title} className="grid items-center gap-8 lg:grid-cols-12">
            <div data-mask className={cn("aspect-[4/5] overflow-hidden lg:col-span-6", i % 2 && "lg:order-2 lg:col-start-7")}><Photo img={img} sizes="(min-width: 64rem) 50vw, 100vw" /></div>
            <div className={cn("lg:col-span-5", i % 2 ? "lg:order-1 lg:col-start-1 lg:row-start-1" : "lg:col-start-8")}>
              <p data-reveal className="caps num text-bronze">Chapter 0{i + 1}</p>
              <h2 data-split className="display mt-4 text-[clamp(2.5rem,1.4rem+3.6vw,5rem)]">{title}</h2>
              <p data-reveal className="mt-5 max-w-md text-lg text-umber">{text}</p>
            </div>
          </section>
        ))}
        <div data-reveal className="flex flex-wrap justify-center gap-4"><BtnLink href="/shop">Explore collection</BtnLink><BtnLink href="/discover" variant="line">Find your scent</BtnLink></div>
      </div>
    </>
  );
}
