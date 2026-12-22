import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { btn } from "@/components/ui";
import { Banner } from "@/components/ui/Banner";
import { bottle } from "@/content/images";
import { site, waLink } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <Banner label="Contact" title="Speak with the" em="house." text="A concierge page with clearly fictional details." img={bottle.dusk} />
      <section className="wrap grid gap-14 py-16 lg:grid-cols-12 lg:py-24">
        <div className="min-w-0 lg:col-span-5">
          <p className="caps text-bronze">Demo details, not real</p>
          <dl className="mt-4 border-t border-ink/15">
            {([["Salon", site.address], ["Email", site.email], ["Telephone", site.phone], ["WhatsApp", site.whatsappShown], ["Hours", "Monday to Saturday, 11:00 to 20:00 (illustrative)"]] as const).map(([t, d]) => <div key={t} className="border-b border-ink/15 py-4"><dt className="caps opacity-65">{t}</dt><dd className="display mt-1 text-2xl break-words">{d}</dd></div>)}
          </dl>
          <a href={waLink("Hello OUDÉ, I have a question about a fragrance. (Demo enquiry)")} target="_blank" rel="noopener noreferrer" className={`${btn("line")} mt-6`}>Prepare a WhatsApp enquiry</a>
          <p className="mt-3 text-xs text-umber">{site.whatsapp ? "Opens WhatsApp with a prefilled message." : "No business number is configured: WhatsApp opens with the text ready and you choose the chat."}</p>
          <div id="social" className="mt-10 scroll-mt-28 bg-parchment p-6"><h2 className="display text-2xl">Social</h2><p className="mt-2 text-sm text-umber">OUDÉ is fictional, so it has no social accounts. A real brand&apos;s Instagram, Facebook and WhatsApp would be linked here.</p></div>
        </div>
        <div className="min-w-0 lg:col-span-6 lg:col-start-7"><h2 className="display mb-6 text-4xl">Write to us</h2><ContactForm /></div>
      </section>
    </>
  );
}
