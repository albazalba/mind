import type { Metadata } from "next";
import { NOINDEX } from "@/lib/seo";

export const metadata: Metadata = {
  ...NOINDEX,
  title: "Account",
  robots: NOINDEX.robots,
};

export default function PrivateChromeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
