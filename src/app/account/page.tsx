import type { Metadata } from "next";
import { Account } from "@/components/account/Account";

export const metadata: Metadata = { title: "Account (demo)" };

export default function Page() {
  return <Account />;
}
