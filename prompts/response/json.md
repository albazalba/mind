Return ONLY a JSON object. No markdown fences. No preamble.

Schema:
{
  "markdown": "user-facing reply in markdown. Use only headings that earn their place among: What may be happening; What psychology says; What neuroscience suggests; Why the pattern can continue; What you can try; What to observe.",
  "clarifying": null or { "prompt": "string", "options": ["...", "...", "...", "..."] },
  "experiments": [
    {
      "name": "string",
      "rationale": "why this move, for this loop",
      "protocol": "concrete, tied to something they actually do",
      "observe": "what would count as information",
      "caveat": "when not to try"
    }
  ],
  "sidebar": {
    "why": "one or two sentences about THIS loop",
    "concepts": [{ "slug": "kebab-case", "name": "string", "one_line": "string", "evidence_level": "high|moderate|limited|speculative" }],
    "mechanisms": [{ "name": "string", "note": "string", "confidence": "high|moderate|limited|speculative" }],
    "uncertainty": ["string"]
  }
}

The markdown must be specific to `user_message`. If it could be pasted onto a different problem unchanged, rewrite it.
