import { Flower } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

export function ChatHeader() {
  return (
    <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/40 py-3 px-4 md:px-6">
      <div className="max-w-2xl mx-auto flex items-center gap-4">
        <Avatar className="h-12 w-12 bg-secondary text-secondary-foreground flex items-center justify-center border shadow-sm">
          <Flower className="h-6 w-6 opacity-70" />
        </Avatar>
        <div className="flex flex-col">
          <h1 className="font-serif text-lg font-medium tracking-wide">Aurene</h1>
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-40"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary/60"></span>
            </span>
            here with you
          </span>
        </div>
      </div>
    </div>
  );
}
