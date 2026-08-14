import { permanentRedirect, notFound } from "next/navigation";
import { LEGACY_REDIRECTS } from "@/content/knowledge";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(LEGACY_REDIRECTS).map((slug) => ({ slug }));
}

export default async function LegacyTopicRedirect({ params }: Props) {
  const { slug } = await params;
  const dest = LEGACY_REDIRECTS[slug];
  if (dest) permanentRedirect(dest);
  notFound();
}
