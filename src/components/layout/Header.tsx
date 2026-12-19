import { Bot } from "lucide-react";
const BOT_URL = "https://t.me/vortextai_bot";
export function Header() {
  return <header className="sticky top-0 z-30 flex min-w-0 items-center justify-between border-b border-[var(--border)] bg-[var(--panel)] px-4 py-3">
    <a href="#home" className="font-semibold tracking-[.18em]">VORTEX <span>AI</span></a>
    <a href={BOT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border)] px-3 py-2 text-sm"><Bot className="h-4 w-4 shrink-0" strokeWidth={1.75}/>Telegram</a>
  </header>;
}
