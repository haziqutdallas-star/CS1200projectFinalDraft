import { Sparkles, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export default function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex gap-4 animate-fade-in",
        isUser ? "justify-end" : "justify-start"
      )}
      data-testid={`message-${role}`}
    >
      {!isUser && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
        </div>
      )}
      
      <div className={cn("flex flex-col gap-1", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 max-w-2xl break-words",
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-card-border text-card-foreground"
          )}
          data-testid={`message-content-${role}`}
        >
          <p className={cn("text-base whitespace-pre-wrap", isUser ? "font-medium" : "font-normal")}>
            {content}
          </p>
        </div>
        {timestamp && (
          <span className="text-xs text-muted-foreground opacity-60" data-testid={`message-timestamp-${role}`}>
            {timestamp}
          </span>
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <UserCircle className="w-4 h-4 text-secondary-foreground" />
          </div>
        </div>
      )}
    </div>
  );
}
