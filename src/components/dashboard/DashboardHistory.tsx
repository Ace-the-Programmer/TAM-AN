import { Clock } from "lucide-react";

export function DashboardHistory() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Clock className="w-8 h-8 text-muted-foreground/50" />
      </div>
      <p className="text-muted-foreground text-base">No payments</p>
    </div>
  );
}
