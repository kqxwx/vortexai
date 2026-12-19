const features = [{ title: "Один рабочий стол", body: "История диалогов и инструменты собраны в одном месте." }, { title: "Твой AI-провайдер", body: "Подключай совместимый endpoint и выбирай модель." }, { title: "Твои данные", body: "Экспортируй историю и управляй локальным хранением." }, { title: "Три темы", body: "Midnight, Galaxy Ice и Light без перезагрузки." }];
export function FeaturesGrid() {
  return <section className="mx-auto max-w-5xl px-6 py-10"><div className="grid gap-3 sm:grid-cols-2">{features.map((feature) => <article key={feature.title} className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-5"><h3 className="font-semibold">{feature.title}</h3><p className="mt-2 text-sm text-[var(--muted)]">{feature.body}</p></article>)}</div></section>;
}
