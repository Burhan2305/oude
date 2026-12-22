import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Banner } from "@/components/ui/Banner";
import { bottle } from "@/content/images";

export const metadata: Metadata = { title: "The Oud Collection" };

export default function OudPage() {
  return (
    <>
      <Banner label="The Oud Collection" title="Smoke, resin," em="time." text="Our interpretation of oud, from concentrated attar to black leather." img={bottle.attar} />
      <Catalogue preset="oud" />
    </>
  );
}
