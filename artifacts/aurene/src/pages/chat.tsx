import { useEffect, useRef } from "react";
import { useChat } from "@/hooks/use-chat";
import { ChatHeader } from "@/components/chat-header";
import { ChatMessage, TypingIndicator } from "@/components/chat-message";
import { ChatInput } from "@/components/chat-input";

export default function ChatPage() {
  const { messages, sendMessage, isTyping } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background overflow-hidden relative">
      {/* Soft warm ambient glow in background */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <ChatHeader />
      
      <div className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-thin relative z-0">
        <div className="max-w-2xl mx-auto flex flex-col pt-4 pb-2">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} className="h-4" />
        </div>
      </div>

      <div className="shrink-0 relative z-10">
        <ChatInput onSend={sendMessage} />
      </div>
    </div>
  );
}
