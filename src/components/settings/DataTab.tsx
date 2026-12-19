export function DataTab({ onExport, onClear }: { onExport: () => void; onClear: () => void }) {
  return <div className="flex flex-wrap gap-2"><button onClick={onExport} className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm">Export settings</button><button onClick={onClear} className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm">Clear history</button></div>;
}