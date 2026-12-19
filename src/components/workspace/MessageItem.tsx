import type { ChatMessage } from "../../types";
import { Copy } from "lucide-react";
export function MessageItem({ message }: { message: ChatMessage }) {
  const copy = () => { void navigator.clipboard?.writeText(message.content); };
  return <article className="flex min-w-0 gap-3 py-4"><div className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--border)] text-xs">{message.role === "user" ? "Y" : "V"}</div><div className="min-w-0 flex-1"><p className="mb-1 text-xs text-[var(--muted)]">{message.role === "user" ? "You" : "VORTEX AI"}</p><p className="whitespace-pre-wrap break-words text-sm leading-7">{message.content}</p><button onClick={copy} aria-label="Copy message" className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--muted)]"><Copy className="h-3.5 w-3.5"/>Copy</button></div></article>;
}
