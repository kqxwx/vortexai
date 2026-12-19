import type { Chat } from "../types";

export function exportChatMarkdown(chat: Chat): string {
  const lines = [`# ${chat.title}`, "", `_Updated: ${new Date(chat.updatedAt).toISOString()}_`, ""];
  for (const message of chat.messages) lines.push(`## ${message.role === "user" ? "You" : "VORTEX AI"}`, "", message.content, "");
  return lines.join("\n");
}

export function exportChatJson(chat: Chat): string {
  return JSON.stringify({ version: 1, chat }, null, 2);
}

export function downloadText(filename: string, content: string, type = "text/plain;charset=utf-8"): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
