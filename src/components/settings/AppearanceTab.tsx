import type { Theme } from "../../types";
export function AppearanceTab({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) {
  return <div className="flex flex-wrap gap-2">{(["midnight", "galaxy-ice", "light"] as const).map((value) => <button key={value} aria-pressed={theme === value} onClick={() => onChange(value)} className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm">{value}</button>)}</div>;
}