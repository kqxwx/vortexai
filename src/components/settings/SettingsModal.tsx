import type { ReactNode } from "react";
export function SettingsModal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return <div role="dialog" aria-modal="true" aria-label="Settings" className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onMouseDown={onClose}><section className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-5" onMouseDown={(event) => event.stopPropagation()}><div className="mb-4 flex justify-end"><button onClick={onClose}>Close</button></div>{children}</section></div>;
}