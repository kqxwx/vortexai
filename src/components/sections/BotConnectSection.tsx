import { Bot, Copy, ExternalLink } from "lucide-react";
const URL = "https://t.me/vortextai_bot";
export function BotConnectSection() {
  const copy = () => { void navigator.clipboard?.writeText("@vortextai_bot"); };
  return <section id="telegram" className="mx-auto my-12 grid max-w-5xl gap-5 rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 md:grid-cols-[1fr_auto] md:items-center">
    <div><p className="text-xs uppercase tracking-[.2em] text-[var(--muted)]">Connect</p><h2 className="mt-2 text-2xl font-semibold">Telegram-бот @vortextai_bot</h2><p className="mt-2 max-w-xl text-sm text-[var(--muted)]">Открой VORTEX AI в Telegram, чтобы продолжить общение с ассистентом.</p><button onClick={copy} className="mt-4 inline-flex items-center gap-2 text-sm"><Copy className="h-4 w-4"/>Скопировать @vortextai_bot</button></div>
    <a href={URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent-strong)] px-5 py-3 text-sm font-semibold text-[var(--bg)]"><Bot className="h-4 w-4"/>Запустить бота<ExternalLink className="h-4 w-4"/></a>
  </section>;
}
