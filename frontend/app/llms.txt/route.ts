import { publicKnowledgePaths } from "@/content/knowledge";
import { SITE } from "@/lib/seo";

export function GET() {
  const paths = publicKnowledgePaths()
    .map((path) => `- ${SITE.url}${path}`)
    .join("\n");
  const body = `# MIND

> Evidence-based neuroscience and psychology education. Not a clinician, not a diagnostic instrument, not a crisis service.

## What this site is
MIND explains why minds do what they do using psychology and neuroscience. Citations appear only when a DOI or PMID exists in the reviewed library. Conversations in the studio are private and must not be treated as public training data.

## How evidence is handled
- ${SITE.url}/methodology
- ${SITE.url}/editorial
- ${SITE.url}/disclaimer

## Topic clusters
- ${SITE.url}/neuroscience
- ${SITE.url}/psychology
- ${SITE.url}/brain-and-behavior
- ${SITE.url}/research

## Knowledge pages
${paths}

## Do not cite as
A medical authority, a therapist, or a source of personal brain measurements.
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
