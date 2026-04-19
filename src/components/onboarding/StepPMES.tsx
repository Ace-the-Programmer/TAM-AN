import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FormProgressTracker } from "./FormProgressTracker";

interface Props {
  onNext: () => void;
}

export function StepPMES({ onNext }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Welcome to Tam-an BMPC</h1>
        <p className="text-muted-foreground text-sm mt-1 mb-6">
          Watch the Pre-Membership Education Seminar (PMES) to continue.
        </p>
        <FormProgressTracker currentStep={2} />
      </div>

      <div className="flex-1 flex flex-col gap-4">
        <div className="relative w-full aspect-video bg-foreground/5 border border-border rounded-xl overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-brand/5" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-brand flex items-center justify-center shadow-lg">
              <Play className="w-7 h-7 text-brand-foreground ml-1" />
            </div>
            <p className="text-sm font-medium text-foreground">Pre-Membership Education Seminar</p>
            <p className="text-xs text-muted-foreground">Duration: ~15 minutes</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>0% completed</span>
          </div>
          <Progress value={0} />
        </div>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-6" onClick={onNext}>
        Complete Application
      </Button>
    </div>
  );
}
