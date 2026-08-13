export const SITE = {
  name: "MIND",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  title: "MIND — Understand your mind",
  description:
    "Explore thoughts, emotions and behavior through the lens of neuroscience and psychology. Evidence-aware explanations, not diagnoses.",
};

export function canonical(path: string) {
  return `${SITE.url}${path}`;
}
