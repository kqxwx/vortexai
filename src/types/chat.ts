export type ChatMessage = { id: string; role: "user" | "assistant"; content: string; createdAt: number };
export type Chat = { id: string; title: string; messages: ChatMessage[]; updatedAt: number; pinned?: boolean };
