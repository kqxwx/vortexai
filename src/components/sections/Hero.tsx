const URL = "https://t.me/vortextai_bot";
export function Hero() {
  return <section id="home" className="mx-auto grid min-h-[48vh] max-w-5xl content-center gap-5 px-6 py-16">
    <p className="text-xs uppercase tracking-[.24em] text-[var(--muted)]">Your personal AI space</p>
    <h1 className="max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">Идеи становятся <span className="text-[var(--accent)]">действием.</span></h1>
    <p className="max-w-xl text-base text-[var(--muted)]">VORTEX AI — единое пространство для вопросов, обучения, творчества и разработки.</p>
    <div className="flex flex-wrap gap-3"><a href="#workspace" className="rounded-xl bg-[var(--accent-strong)] px-5 py-3 text-sm font-semibold text-[var(--bg)]">Открыть чат</a><a href={URL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm">Открыть Telegram-бота</a></div>
  </section>;
}
