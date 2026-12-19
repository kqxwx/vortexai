const BOT = "https://t.me/vortextai_bot";
const GITHUB = "https://github.com/kqxwx/vortexai";
export function Footer() {
  return <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-6 py-6 text-sm text-[var(--muted)]"><span>© 2026 VORTEX AI</span><nav className="flex gap-4"><a href={BOT} target="_blank" rel="noopener noreferrer">@vortextai_bot</a><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></nav></footer>;
}