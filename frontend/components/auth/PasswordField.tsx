"use client";

import { useState } from "react";

export function passwordScore(value: string): number {
  if (value.length >= 20) return 4;
  if (value.length >= 16) return 3;
  if (value.length >= 12) return 2;
  if (value.length >= 8) return 1;
  return 0;
}

const LABELS = ["Too short", "Short", "Usable", "Strong", "Excellent"];

export function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  showStrength = false,
  minLength = 12,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  showStrength?: boolean;
  minLength?: number;
}) {
  const [visible, setVisible] = useState(false);
  const score = passwordScore(value);
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">{label}</span>
      <div className="mt-2 flex items-end gap-3 border-b border-ink">
        <input
          type={visible ? "text" : "password"}
          required
          minLength={minLength}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent py-2 outline-none"
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((v) => !v)}
          className="touch-target shrink-0 self-center font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {showStrength && value ? (
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-4">
          {LABELS[score]}. Prefer a long passphrase.
        </p>
      ) : null}
    </label>
  );
}
