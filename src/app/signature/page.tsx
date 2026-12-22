import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Banner } from "@/components/ui/Banner";
import { bottle } from "@/content/images";

export const metadata: Metadata = { title: "Signature Collection" };

export default function SignaturePage() {
  return (
    <>
      <Banner label="Signature Collection" title="Our" em="signature." text="The compositions that define the house." img={bottle.satin} />
      <Catalogue preset="signature" />
    </>
  );
}
