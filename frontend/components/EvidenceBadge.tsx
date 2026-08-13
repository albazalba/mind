const LABEL: Record<string, string> = {
  high: "High confidence",
  moderate: "Moderate confidence",
  limited: "Limited evidence",
  speculative: "Speculative",
  none: "Not enough evidence yet",
  unknown: "Not enough evidence yet",
};

export function EvidenceBadge({ level }: { level?: string }) {
  if (!level) return null;
  const normalized = level.trim().toLowerCase();
  return (
    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
      {LABEL[normalized] || level}
    </span>
  );
}
