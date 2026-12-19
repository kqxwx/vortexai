import { useRef } from "react";
import { Send } from "lucide-react";
export function Composer({ value, onChange, onSend, disabled = false }: { value: string; onChange: (value: string) => void; onSend: () => void; disabled?: boolean }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  return <div className="mx-auto flex w-full max-w-3xl items-end gap-2 rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-3"><textarea ref={ref} value={value} onChange={(event) => { onChange(event.target.value); event.target.style.height = "auto"; event.target.style.height = `${Math.min(event.target.scrollHeight, 180)}px`; }} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); onSend(); } }} rows={1} placeholder="Сообщение VORTEX AI…" className="max-h-44 min-h-10 min-w-0 flex-1 resize-none bg-transparent p-2 text-sm outline-none"/><button disabled={disabled || !value.trim()} onClick={onSend} aria-label="Send" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-strong)] text-[var(--bg)] disabled:opacity-40"><Send className="h-4 w-4" strokeWidth={1.75}/></button></div>;
}
