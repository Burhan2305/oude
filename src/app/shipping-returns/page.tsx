import type { Metadata } from "next";
import { Banner } from "@/components/ui/Banner";
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from "@/content/site";
import { pkr } from "@/lib/utils";

export const metadata: Metadata = { title: "Shipping & returns" };

const sections: [string, string, [string, string][]][] = [
  ["shipping", "Shipping", [["Coverage", "An illustrative nationwide service across Pakistan."], ["Cost", `${pkr(SHIPPING_FEE)} per order, complimentary above ${pkr(FREE_SHIPPING_FROM)}.`], ["Timing", "2 to 3 working days to major cities, 3 to 5 elsewhere. Illustrative only."], ["Packaging", "Each bottle would travel sealed, cushioned and in a rigid box."]]],
  ["returns", "Returns", [["Window", "Unopened bottles in original packaging within 7 days of delivery."], ["Opened bottles", "For hygiene, opened fragrance cannot be returned."], ["Damaged or wrong", "Report within 48 hours with photographs for a replacement or refund."], ["Refunds", "A real store would refund by the original method or bank transfer. This demo takes no payment, so there is nothing to refund."]]],
];

export default function Page() {
  return (
    <>
      <Banner label="Customer care" title="Shipping &" em="returns." text="Illustrative policies for a fictional store. They create no real obligation." />
      <div className="wrap max-w-4xl space-y-20 py-16 lg:py-24">
        {sections.map(([id, title, rows]) => (
          <section key={id} id={id} className="scroll-mt-28">
            <h2 data-reveal className="display mb-6 text-5xl">{title}</h2>
            <dl className="border-t border-ink/15">{rows.map(([t, d]) => <div data-reveal key={t} className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-[12rem_1fr]"><dt className="caps pt-1">{t}</dt><dd className="text-umber">{d}</dd></div>)}</dl>
          </section>
        ))}
      </div>
    </>
  );
}
