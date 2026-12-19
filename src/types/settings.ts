import type { Language } from "./i18n";
export type Theme = "midnight" | "galaxy-ice" | "light";
export type SettingsTab = "appearance" | "ai" | "language" | "data";
export type Preferences = { theme: Theme; language: Language; baseUrl: string; model: string; temperature: number; maxTokens: number; systemPrompt: string; apiKey: string; saveHistory: boolean; density: "compact" | "comfortable"; showHints: boolean };
export const DEFAULT_PREFERENCES: Preferences = { theme: "midnight", language: "en", baseUrl: "", model: "gemini-2.5-flash", temperature: 0.7, maxTokens: 2048, systemPrompt: "You are VORTEX AI. Be clear, useful and concise.", apiKey: "", saveHistory: true, density: "comfortable", showHints: true };
