import { useState } from "react";
import { Landmark, Paperclip, ArrowUp } from "lucide-react";

export function DashboardChat() {
  const [message, setMessage] = useState("");

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat header */}
      <div className="px-6 py-4 border-b border-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center">
          <Landmark className="w-5 h-5 text-brand" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Customer care</p>
          <p className="text-xs text-muted-foreground">We're here to help</p>
        </div>
      </div>

      {/* Message area */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground mb-1">Hello!</h2>
          <p className="text-sm text-muted-foreground max-w-[280px]">
            If you have any questions, you can ask our online manager in this chat
          </p>
        </div>
      </div>

      {/* Input area */}
      <div className="px-6 py-4 border-t border-border">
        <div className="flex items-center gap-3 max-w-2xl mx-auto">
          <button className="shrink-0 w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <Paperclip className="w-5 h-5" />
          </button>
          <input
            type="text"
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 h-11 rounded-full bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-brand/30"
          />
          <button className="shrink-0 w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand hover:bg-brand hover:text-brand-foreground transition-colors">
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
