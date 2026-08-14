import type { Citation } from "@/lib/types";
import { safeExternalHref } from "@/lib/safeUrl";
import { EvidenceBadge } from "./EvidenceBadge";

export function CitationCard({ citation, compact = false }: { citation: Citation; compact?: boolean }) {
  const constructed =
    (citation.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${citation.pmid}/` : "") ||
    (citation.doi ? `https://doi.org/${citation.doi}` : "");
  const href = safeExternalHref(citation.url) || safeExternalHref(constructed) || constructed || null;
  if (!citation.doi && !citation.pmid) return null;

  if (compact) {
    return (
      <article className="border-t border-rule py-4">
        <p className="font-serif text-[15px] leading-snug">{citation.title}</p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-3">
          {citation.year ? `${citation.year}` : null}
          {citation.year && citation.journal ? " · " : null}
          {citation.journal}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <EvidenceBadge level={citation.evidence_strength} />
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="touch-target font-mono text-[10px] uppercase tracking-[0.14em] text-forest underline-offset-4 hover:underline"
            >
              View study
            </a>
          ) : null}
        </div>
      </article>
    );
  }

  return (
    <article className="border-t border-rule py-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <p className="font-serif text-[15px] leading-snug">{citation.title}</p>
        <EvidenceBadge level={citation.evidence_strength} />
      </div>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
        {citation.journal}
        {citation.year ? ` · ${citation.year}` : ""}
        {citation.study_type ? ` · ${citation.study_type}` : ""}
      </p>
      {citation.findings ? <p className="mt-2 text-sm text-ink-2">{citation.findings}</p> : null}
      <p className="mt-2 break-all font-mono text-[11px] text-ink-3">
        {citation.doi ? `DOI ${citation.doi}` : null}
        {citation.doi && citation.pmid ? " · " : null}
        {citation.pmid ? `PMID ${citation.pmid}` : null}
      </p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="touch-target mt-2 inline-flex text-sm text-forest underline-offset-4 hover:underline"
        >
          View research
        </a>
      ) : null}
    </article>
  );
}
