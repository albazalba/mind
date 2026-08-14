import type { Metadata } from "next";
import AppStudioShell from "./AppStudioShell";
import { NOINDEX } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Studio",
  ...NOINDEX,
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppStudioShell>{children}</AppStudioShell>;
}
