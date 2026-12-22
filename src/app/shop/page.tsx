import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Banner } from "@/components/ui/Banner";
import { bottle } from "@/content/images";

export const metadata: Metadata = { title: "Shop all" };

export default function ShopPage() {
  return (
    <>
      <Banner label="The house" title="The complete" em="wardrobe." text="Fourteen fictional compositions. Filter by family, price and mood." img={bottle.clear} />
      <Catalogue preset="all" />
    </>
  );
}
