import { beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES } from "../types";
import { readPreferences, safeExport } from "../lib/storage";
beforeEach(() => localStorage.clear());
describe("storage", () => {
  it("returns defaults when storage is empty", () => expect(readPreferences()).toEqual(DEFAULT_PREFERENCES));
  it("never exports the API key", () => {
    const value = JSON.parse(safeExport({ ...DEFAULT_PREFERENCES, apiKey: "secret" })) as { preferences: Record<string, unknown> };
    expect(value.preferences.apiKey).toBeUndefined();
  });
});