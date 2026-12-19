import type { ChatMessage } from "../../types";
import { MessageList } from "./MessageList";
import { Composer } from "./Composer";
export function ChatWorkspace({ messages, value, onChange, onSend, busy = false }: { messages: ChatMessage[]; value: string; onChange: (value: string) => void; onSend: () => void; busy?: boolean }) {
  return <section id="workspace" className="flex min-h-[70vh] min-w-0 flex-col justify-end gap-4 py-6"><div className="min-h-0 flex-1 overflow-y-auto"><MessageList messages={messages}/></div><div className="px-4"><Composer value={value} onChange={onChange} onSend={onSend} disabled={busy}/></div></section>;
}
