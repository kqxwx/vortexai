/** Escapes untrusted text before it is inserted into a text-only markdown/code view. */
export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

export function safeMarkdownSource(input: string): string {
  return input.replaceAll(String.fromCharCode(0), "").slice(0, 200_000);
}
