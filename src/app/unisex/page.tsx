import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Banner } from "@/components/ui/Banner";
import { bottle } from "@/content/images";

export const metadata: Metadata = { title: "Unisex fragrances" };

export default function UnisexPage() {
  return (
    <>
      <Banner label="Unisex" title="Beyond" em="either." text="Compositions that take their meaning from whoever wears them." img={bottle.trio} />
      <Catalogue preset="unisex" />
    </>
  );
}
