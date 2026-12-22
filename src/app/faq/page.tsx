import { Plus } from "lucide-react";
import type { Metadata } from "next";
import { BtnLink } from "@/components/ui";
import { Banner } from "@/components/ui/Banner";
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from "@/content/site";
import { pkr } from "@/lib/utils";

export const metadata: Metadata = { title: "FAQ" };

const groups: [string, [string, string][]][] = [
  ["This demonstration", [["Is OUDÉ a real brand?", "No. OUDÉ, its fragrances, prices and contact details are fictional and were created for a design portfolio."], ["Can I really order?", "No. The checkout previews an order or a WhatsApp message. Nothing is charged, created or delivered."], ["Where is my data kept?", "Your bag, demo profile and history stay in this browser's local storage. Clearing site data removes them."]]],
  ["Fragrance", [["How should I choose?", "Use the discovery guide, then start with the smallest bottle. Wear a fragrance on skin for a full day before deciding."], ["What are top, heart and base notes?", "Top notes appear first and fade soonest, heart notes carry the character, and base notes remain longest."], ["How do I make it last?", "Apply to moisturised skin at pulse points and avoid rubbing. Longevity varies with skin and weather."]]],
  ["Delivery and payment", [["What does delivery cost?", `In this demo, ${pkr(SHIPPING_FEE)} nationwide and complimentary above ${pkr(FREE_SHIPPING_FROM)}.`], ["Which payments are offered?", "The demo shows cash on delivery and a WhatsApp enquiry. There are no card or online payments."], ["Can I return a bottle?", "The illustrative policy accepts unopened bottles within 7 days."]]],
];

export default function Page() {
  return (
    <>
      <Banner label="Customer care" title="Questions," em="answered." text="Clear answers about the demo, the fragrances and the illustrative policies." />
      <div className="wrap max-w-4xl space-y-16 py-16 lg:py-24">
        {groups.map(([group, items]) => (
          <section key={group}>
            <h2 data-reveal className="display mb-4 text-4xl">{group}</h2>
            <div className="border-t border-ink/15">
              {items.map(([q, a]) => (
                <details key={q} className="group border-b border-ink/15">
                  <summary className="display flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-xl sm:text-2xl [&::-webkit-details-marker]:hidden">{q}<Plus className="size-5 shrink-0 transition-transform duration-500 group-open:rotate-45" aria-hidden="true" /></summary>
                  <p className="max-w-2xl pb-6 text-umber">{a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <div className="text-center"><BtnLink href="/contact" variant="line">Ask something else</BtnLink></div>
      </div>
    </>
  );
}
