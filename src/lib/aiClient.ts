import type { ChatMessage, Preferences } from "../types";

export type StreamOptions = {
  endpoint: string;
  preferences: Preferences;
  messages: ChatMessage[];
  signal: AbortSignal;
  onToken: (token: string) => void;
};

type OpenAIChunk = { choices?: Array<{ delta?: { content?: string }; message?: { content?: string } }> };
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

export async function streamChat(options: StreamOptions): Promise<string> {
  const { endpoint, preferences, messages, signal, onToken } = options;
  const response = await fetch(endpoint, {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json", Accept: "text/event-stream, application/json", ...(preferences.apiKey ? { Authorization: `Bearer ${preferences.apiKey}` } : {}) },
    body: JSON.stringify({ model: preferences.model, temperature: preferences.temperature, max_tokens: preferences.maxTokens ?? 2048, stream: true, messages: [{ role: "system", content: preferences.systemPrompt }, ...messages.map(({ role, content }) => ({ role, content }))] })
  });
  if (!response.ok) throw new Error(`AI endpoint returned HTTP ${response.status}`);
  if (!response.body) throw new Error("Streaming is not supported by this endpoint");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let result = "";
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const payload: unknown = await response.json();
    if (isRecord(payload) && typeof payload.text === "string") return payload.text;
    if (isRecord(payload) && typeof payload.reply === "string") return payload.reply;
    throw new Error("The endpoint returned no text or reply field");
  }
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (data === "[DONE]") return result;
        try {
          const chunk: unknown = JSON.parse(data);
          if (!isRecord(chunk) || !Array.isArray(chunk.choices)) continue;
          const choice = chunk.choices[0] as { delta?: { content?: string }; message?: { content?: string } } | undefined;
          const token = choice?.delta?.content ?? choice?.message?.content ?? "";
          if (typeof token === "string" && token) { result += token; onToken(token); }
        } catch { /* Ignore incomplete or non-JSON SSE frames. */ }
      }
    }
  } finally { reader.releaseLock(); }
  return result;
}
