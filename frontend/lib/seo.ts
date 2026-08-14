import type { Metadata } from "next";

const PRODUCTION_SITE = "https://mind-phi-hazel.vercel.app";

export const SITE = {
  name: "MIND",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? PRODUCTION_SITE : "http://localhost:3000")).replace(
    /\/$/,
    "",
  ),
  title: "MIND — Understand your mind",
  description:
    "Explore thoughts, emotions and behavior through neuroscience and psychology. Evidence-aware explanations, not diagnoses.",
  locale: "en_US",
};

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path.replace(/\/$/, "") || path;
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return normalized === "/" ? `${SITE.url}/` : `${SITE.url}${normalized}`;
}

export const NOINDEX: Pick<Metadata, "robots"> = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  type?: "website" | "article";
  published?: string;
  modified?: string;
  image?: string;
  keywords?: string[];
};

export function generatePageMetadata({
  title,
  description,
  path,
  index = true,
  type = "website",
  published,
  modified,
  image,
  keywords,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = title.includes("MIND") ? title : `${title}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true } : NOINDEX.robots,
    openGraph: {
      title: ogTitle,
      description,
      url,
      type,
      siteName: SITE.name,
      locale: SITE.locale,
      ...(image ? { images: [{ url: image }] } : {}),
      ...(published ? { publishedTime: published } : {}),
      ...(modified ? { modifiedTime: modified } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: ogTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
