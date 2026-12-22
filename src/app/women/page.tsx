import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Banner } from "@/components/ui/Banner";
import { scene } from "@/content/images";

export const metadata: Metadata = { title: "Women's fragrances" };

export default function WomenPage() {
  return (
    <>
      <Banner label="For Her" title="For" em="her." text="Rose, amber, vanilla and silk musk, each with a point of view." img={scene.woman} />
      <Catalogue preset="women" />
    </>
  );
}
