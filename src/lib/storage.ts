import { DEFAULT_PREFERENCES, type Chat, type Preferences } from "../types";

const PREFS = "vortex.preferences.v2";
const CHATS = "vortex.chats.v2";
const API_KEY = "vortex.api-key.session";
const themes = new Set(["midnight", "galaxy-ice", "light"]);
const languages = new Set(["ru", "en", "uk", "de", "fr", "es", "pl"]);
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const isChat = (value: unknown): value is Chat => isRecord(value)
  && typeof value.id === "string" && typeof value.title === "string"
  && typeof value.updatedAt === "number" && Array.isArray(value.messages)
  && value.messages.every((message: unknown) => isRecord(message)
    && typeof message.id === "string"
    && (message.role === "user" || message.role === "assistant")
    && typeof message.content === "string"
    && typeof message.createdAt === "number");

export function readPreferences(): Preferences {
  try {
    const raw = localStorage.getItem(PREFS);
    const value: unknown = raw ? JSON.parse(raw) : null;
    const saved = isRecord(value) ? value : {};
    const language = typeof saved.language === "string" && languages.has(saved.language) ? saved.language : DEFAULT_PREFERENCES.language;
    const browserLanguage = typeof navigator === "undefined" ? "en" : (navigator.languages?.[0] ?? navigator.language ?? "en").split("-")[0]?.toLowerCase() ?? "en";
    const detected = languages.has(browserLanguage) ? browserLanguage : "en";
    const theme = typeof saved.theme === "string" && themes.has(saved.theme) ? saved.theme : DEFAULT_PREFERENCES.theme;
    const apiKey = sessionStorage.getItem(API_KEY) ?? "";
    return {
      ...DEFAULT_PREFERENCES,
      ...saved,
      language: (raw && typeof saved.language === "string" ? language : detected) as Preferences["language"],
      theme: theme as Preferences["theme"],
      apiKey,
      baseUrl: typeof saved.baseUrl === "string" ? saved.baseUrl : "",
      model: typeof saved.model === "string" ? saved.model : DEFAULT_PREFERENCES.model,
      systemPrompt: typeof saved.systemPrompt === "string" ? saved.systemPrompt : DEFAULT_PREFERENCES.systemPrompt,
      temperature: typeof saved.temperature === "number" ? Math.min(2, Math.max(0, saved.temperature)) : DEFAULT_PREFERENCES.temperature,
      maxTokens: typeof saved.maxTokens === "number" ? Math.min(32768, Math.max(1, Math.floor(saved.maxTokens))) : DEFAULT_PREFERENCES.maxTokens,
      saveHistory: typeof saved.saveHistory === "boolean" ? saved.saveHistory : DEFAULT_PREFERENCES.saveHistory,
      density: saved.density === "compact" ? "compact" : "comfortable",
      showHints: typeof saved.showHints === "boolean" ? saved.showHints : DEFAULT_PREFERENCES.showHints
    };
  } catch { return DEFAULT_PREFERENCES; }
}

export function writePreferences(value: Preferences): void {
  try {
    const { apiKey, ...safePreferences } = value;
    localStorage.setItem(PREFS, JSON.stringify(safePreferences));
    if (apiKey) sessionStorage.setItem(API_KEY, apiKey);
    else sessionStorage.removeItem(API_KEY);
  } catch { /* Storage can be disabled or full. */ }
}

export function readChats(enabled: boolean): Chat[] {
  if (!enabled) return [];
  try {
    const value: unknown = JSON.parse(localStorage.getItem(CHATS) ?? "[]");
    return Array.isArray(value) ? value.filter(isChat) : [];
  } catch { return []; }
}

export function writeChats(chats: Chat[], enabled: boolean): void {
  try {
    if (enabled) localStorage.setItem(CHATS, JSON.stringify(chats));
    else localStorage.removeItem(CHATS);
  } catch { /* QuotaExceededError: keep the current in-memory session alive. */ }
}

export function clearChats(): void { try { localStorage.removeItem(CHATS); } catch { /* ignore */ } }
export function resetPreferences(): void {
  try { localStorage.removeItem(PREFS); sessionStorage.removeItem(API_KEY); } catch { /* ignore */ }
}
export function safeExport(preferences: Preferences): string {
  const { apiKey, ...safe } = preferences;
  void apiKey;
  return JSON.stringify({ version: 2, preferences: safe }, null, 2);
}
