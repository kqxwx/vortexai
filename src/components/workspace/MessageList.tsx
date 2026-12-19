import type { ChatMessage } from "../../types";
import { MessageItem } from "./MessageItem";
export function MessageList({ messages }: { messages: ChatMessage[] }) {
  return <div className="mx-auto w-full max-w-3xl px-4">{messages.map((message) => <MessageItem key={message.id} message={message}/>)}</div>;
}
