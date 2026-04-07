import { Moon, Sun, Sparkles } from "lucide-react";
import { useTheme } from "next-themes";

export function ChatHeader() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="sticky top-0 z-20 glass-header border-b border-border/30">
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-3 flex items-center gap-4">
        {/* Avatar with glow */}
        <div className="relative shrink-0">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/60 to-secondary flex items-center justify-center border border-primary/20 shadow-md">
            <span className="text-xl animate-heartbeat select-none">🌸</span>
          </div>
          {/* Online pulse */}
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-emerald-400 shadow-sm">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
          </span>
        </div>

        {/* Name & status */}
        <div className="flex-1 min-w-0">
          <h1 className="font-serif text-[17px] font-medium text-foreground leading-tight tracking-wide">
            Aurene
          </h1>
          <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary/70" />
            <span>here with you, always</span>
          </p>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="h-9 w-9 rounded-full flex items-center justify-center border border-border/50 bg-secondary/60 hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
