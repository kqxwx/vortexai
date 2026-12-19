import { languages } from "../../i18n/translations";
import type { Language } from "../../types";
export function LanguageTab({ value, onChange }: { value: Language; onChange: (value: Language) => void }) {
  return <select value={value} onChange={(event) => onChange(event.target.value as Language)} className="rounded-xl border border-[var(--border)] bg-[var(--panel-2)] p-3">{languages.map((language) => <option key={language.code} value={language.code}>{language.label}</option>)}</select>;
}