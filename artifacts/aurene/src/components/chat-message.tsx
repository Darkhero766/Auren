import { cn } from "@/lib/utils";
import { ChatMessage as ChatMessageType } from "@/hooks/use-chat";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full msg-enter mb-4",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "flex max-w-[80%] md:max-w-[72%] gap-2.5",
          isUser ? "flex-row-reverse" : "flex-row"
        )}
      >
        {/* Aurene avatar */}
        {!isUser && (
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/40 to-secondary flex items-center justify-center shrink-0 mt-auto border border-primary/15 shadow-sm text-base">
            🌸
          </div>
        )}

        <div className={cn("flex flex-col gap-1", isUser ? "items-end" : "items-start")}>
          {/* Bubble */}
          <div
            className={cn(
              "px-4 py-3 text-[15px] leading-relaxed shadow-sm",
              isUser
                ? "bubble-user text-primary-foreground rounded-2xl rounded-br-sm font-medium"
                : "bubble-aurene text-secondary-foreground rounded-2xl rounded-bl-sm"
            )}
          >
            {message.isStreaming && !message.content ? (
              <span className="opacity-50 text-sm italic">…</span>
            ) : (
              <span style={{ whiteSpace: "pre-wrap" }}>{message.content}</span>
            )}
          </div>

          {/* Timestamp */}
          <div
            className={cn(
              "text-[11px] text-muted-foreground/70 px-1 flex items-center gap-1.5",
              isUser ? "flex-row-reverse" : "flex-row"
            )}
          >
            <span>
              {new Date(message.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            {isUser && (
              <span className="opacity-50">Delivered</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex w-full justify-start msg-enter mb-4">
      <div className="flex gap-2.5">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/40 to-secondary flex items-center justify-center shrink-0 border border-primary/15 shadow-sm text-base">
          🌸
        </div>
        <div className="bubble-aurene rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm flex items-center gap-2 h-12">
          <span className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-typing-dot" />
          <span className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-typing-dot" />
          <span className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-typing-dot" />
        </div>
      </div>
    </div>
  );
}
