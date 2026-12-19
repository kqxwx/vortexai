import { describe, expect, it } from "vitest";
import { detectLanguage } from "../i18n/useI18n";
describe("language fallback", () => {
  it("falls back to English when browser language is unsupported", () => {
    Object.defineProperty(globalThis, "navigator", { configurable: true, value: { languages: ["xx-YY"], language: "xx-YY" } });
    expect(detectLanguage()).toBe("en");
  });
});