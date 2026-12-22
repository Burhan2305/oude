import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Banner } from "@/components/ui/Banner";
import { scene } from "@/content/images";

export const metadata: Metadata = { title: "Men's fragrances" };

export default function MenPage() {
  return (
    <>
      <Banner label="For Him" title="For" em="him." text="Woods, leather and cool roots: presence without volume." img={scene.man} />
      <Catalogue preset="men" />
    </>
  );
}
