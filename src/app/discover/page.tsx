import type { Metadata } from "next";
import { Guide } from "@/components/discover/Guide";
import { Banner } from "@/components/ui/Banner";
import { bottle } from "@/content/images";

export const metadata: Metadata = { title: "Fragrance discovery" };

export default function Page() {
  return (
    <>
      <Banner label="Fragrance discovery" title="Find your" em="signature." text="Five short questions. Honest matches from our fictional wardrobe." img={bottle.droplets} />
      <Guide />
    </>
  );
}
