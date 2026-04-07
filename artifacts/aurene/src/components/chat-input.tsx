import { useEffect, useRef } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!textareaRef.current) return;
    const val = textareaRef.current.value;
    if (val.trim()) {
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
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <div className="p-4 bg-gradient-to-t from-background via-background to-transparent pb-6 pt-8">
      <div className="relative max-w-2xl mx-auto flex items-end gap-2 bg-background border shadow-sm rounded-[2rem] p-2 focus-within:ring-1 focus-within:ring-ring transition-all">
        <textarea
          ref={textareaRef}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={disabled}
          placeholder="Message Aurene..."
          className="flex-1 max-h-[120px] min-h-[44px] resize-none bg-transparent border-0 focus:ring-0 px-4 py-3 text-[15px] leading-relaxed placeholder:text-muted-foreground scrollbar-thin outline-none"
          rows={1}
        />
        <Button
          size="icon"
          onClick={handleSubmit}
          disabled={disabled}
          className="rounded-full h-11 w-11 shrink-0 bg-primary text-primary-foreground hover:opacity-90 transition-opacity mb-0.5 mr-0.5"
        >
          <Send className="h-5 w-5 ml-0.5" />
        </Button>
      </div>
    </div>
  );
}
