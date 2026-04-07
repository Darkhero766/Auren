import { useRef } from "react";
import { SendHorizonal } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!textareaRef.current) return;
    const val = textareaRef.current.value.trim();
    if (val && !disabled) {
      onSend(val);
      textareaRef.current.value = "";
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 130)}px`;
    }
  };

  return (
    <div className="px-4 pb-6 pt-3 bg-gradient-to-t from-background via-background/95 to-transparent">
      <div className="relative max-w-2xl mx-auto flex items-end gap-2 bg-card border border-border/60 shadow-md rounded-[1.75rem] p-2 focus-within:border-primary/40 focus-within:shadow-lg transition-all duration-200">
        <textarea
          ref={textareaRef}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={disabled}
          placeholder={disabled ? "Aurene is thinking…" : "Share what's on your mind…"}
          className="flex-1 max-h-[130px] min-h-[44px] resize-none bg-transparent border-0 focus:ring-0 px-4 py-3 text-[15px] leading-relaxed placeholder:text-muted-foreground/60 outline-none font-sans"
          rows={1}
        />
        <button
          onClick={handleSubmit}
          disabled={disabled}
          className="rounded-full h-11 w-11 shrink-0 flex items-center justify-center mb-0.5 mr-0.5 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-sm hover:opacity-90 active:scale-95 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <SendHorizonal className="h-4.5 w-4.5" />
        </button>
      </div>
      <p className="text-center text-[10px] text-muted-foreground/40 mt-2.5">
        Aurene is an AI companion. For real support, please reach out to someone you trust.
      </p>
    </div>
  );
}
