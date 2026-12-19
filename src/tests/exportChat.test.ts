import { describe, expect, it } from "vitest";
import { exportChatJson, exportChatMarkdown } from "../lib/exportChat";
import type { Chat } from "../types";
const chat: Chat = { id: "c1", title: "Test", updatedAt: 0, messages: [{ id: "m1", role: "user", content: "Hello", createdAt: 0 }] };
describe("chat export", () => {
  it("exports markdown content", () => expect(exportChatMarkdown(chat)).toContain("Hello"));
  it("exports versioned JSON", () => expect(JSON.parse(exportChatJson(chat)).version).toBe(1));
});