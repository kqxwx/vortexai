import { escapeHtml } from "../../lib/markdown";
export function CodeBlock({ code }: { code: string }) {
  return <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--panel-2)] p-4 text-sm"><code>{escapeHtml(code)}</code></pre>;
}
