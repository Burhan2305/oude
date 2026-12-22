import type { Metadata } from "next";
import { Checkout } from "@/components/cart/Checkout";

export const metadata: Metadata = { title: "Checkout (demo)" };

export default function Page() {
  return <Checkout />;
}
