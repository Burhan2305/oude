import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { AllFragrances, Campaign } from "@/components/home/Sections";
import { Signature } from "@/components/home/Signature";

export default function Home() {
  return (
    <>
      <Hero />
      <Signature />
      <AllFragrances />
      <Campaign />
      <Newsletter />
    </>
  );
}
