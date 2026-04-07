import { useEffect, useRef } from "react";
import { useChat } from "@/hooks/use-chat";
import { ChatHeader } from "@/components/chat-header";
import { ChatMessage, TypingIndicator } from "@/components/chat-message";
import { ChatInput } from "@/components/chat-input";

const DAILY_AFFIRMATION = "You are worthy of the life you want.";

export default function ChatPage() {
  const { messages, sendMessage, isTyping, isWaiting } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isWaiting]);

  const isResponding = isTyping || isWaiting;

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background overflow-hidden relative">
      {/* Ambient background orbs */}
      <div
        className="glow-orb w-[55vw] h-[55vw] max-w-[420px] max-h-[420px] bg-primary/30"
        style={{ top: "-12%", left: "-16%" }}
      />
      <div
        className="glow-orb w-[50vw] h-[50vw] max-w-[380px] max-h-[380px] bg-amber-300/20"
        style={{ bottom: "-10%", right: "-12%" }}
      />
      <div
        className="glow-orb w-[30vw] h-[30vw] max-w-[240px] max-h-[240px] bg-rose-300/15"
        style={{ top: "40%", right: "5%" }}
      />

      <ChatHeader />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl mx-auto flex flex-col pt-6 pb-2">

          {/* Daily affirmation banner — shows above first message */}
          {messages.length <= 1 && (
            <div className="text-center mb-8 px-4 msg-enter">
              <div className="inline-block bg-primary/10 border border-primary/20 rounded-2xl px-5 py-3">
                <p className="text-[11px] uppercase tracking-widest text-primary/60 mb-1 font-medium">
                  Today's reminder
                </p>
                <p className="font-serif text-[14px] text-foreground/80 italic">
                  "{DAILY_AFFIRMATION}"
                </p>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {isResponding && <TypingIndicator />}

          <div ref={bottomRef} className="h-4" />
        </div>
      </div>

      {/* Input */}
      <div className="shrink-0 relative z-20">
        <ChatInput onSend={sendMessage} disabled={isResponding} />
      </div>
    </div>
  );
}
