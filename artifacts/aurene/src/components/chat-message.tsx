import { cn } from "@/lib/utils";
import { ChatMessage as ChatMessageType } from "@/hooks/use-chat";
import { Flower } from "lucide-react";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex w-full animate-in mb-6", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("flex max-w-[85%] md:max-w-[75%] gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
        {!isUser && (
          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-auto border shadow-sm">
            <Flower className="h-4 w-4 text-foreground/50" />
          </div>
        )}
        
        <div className="flex flex-col gap-1">
          <div
            className={cn(
              "px-5 py-3.5 text-[15px] leading-relaxed shadow-sm",
              isUser 
                ? "bg-primary text-primary-foreground rounded-2xl rounded-br-sm" 
                : "bg-secondary text-secondary-foreground rounded-2xl rounded-bl-sm"
            )}
          >
            {message.content || (message.isStreaming ? "..." : "")}
          </div>
          
          <div className={cn(
            "text-[11px] text-muted-foreground px-1 flex",
            isUser ? "justify-end" : "justify-start"
          )}>
            {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            {isUser && <span className="ml-2 opacity-60">Delivered</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex w-full justify-start animate-in mb-6">
      <div className="flex gap-3 max-w-[85%] md:max-w-[75%]">
        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-auto border shadow-sm">
          <Flower className="h-4 w-4 text-foreground/50" />
        </div>
        <div className="bg-secondary text-secondary-foreground rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm flex items-center gap-1.5 h-12">
          <span className="h-1.5 w-1.5 bg-foreground/40 rounded-full animate-typing-dot" />
          <span className="h-1.5 w-1.5 bg-foreground/40 rounded-full animate-typing-dot" />
          <span className="h-1.5 w-1.5 bg-foreground/40 rounded-full animate-typing-dot" />
        </div>
      </div>
    </div>
  );
}
