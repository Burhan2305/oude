import { Photo } from "@/components/ui/Photo";
import type { Img } from "@/content/images";

/** Campaign header for inner pages: words on obsidian, photograph beside them. */
export function Banner({ label, title, em, text, img, children }: { label: string; title: string; em?: string; text: string; img?: Img; children?: React.ReactNode }) {
  return (
    <header className="on-dark overflow-hidden bg-obsidian text-ivory">
      <div className={img ? "grid lg:grid-cols-12" : ""}>
        <div className={img ? "flex flex-col justify-center px-5 py-16 sm:px-10 lg:col-span-6 lg:py-24 lg:pl-16" : "wrap py-16 lg:py-24"}>
          <p data-hero className="caps text-gold">{label}</p>
          <h1 data-hero data-split className="display mt-5 text-[clamp(2.75rem,1.2rem+5.4vw,6.5rem)]">{title} {em && <em className="text-gold">{em}</em>}</h1>
          <p data-hero className="mt-6 max-w-md text-parchment">{text}</p>
          {children && <div data-hero className="mt-8">{children}</div>}
        </div>
        {img && <div data-bottle className="h-72 overflow-hidden lg:col-span-6 lg:h-auto lg:min-h-[32rem]"><Photo img={img} priority sizes="(min-width: 64rem) 50vw, 100vw" /></div>}
      </div>
    </header>
  );
}
