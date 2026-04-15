import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IDProgressTracker } from "./IDProgressTracker";

interface Props {
  onNext: () => void;
}

export function StepVerificationComplete({ onNext }: Props) {
  return (
    <div className="flex flex-col h-full items-center">
      <div className="w-full">
        <IDProgressTracker currentStep={3} />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <div className="w-24 h-24 rounded-full bg-brand-light flex items-center justify-center">
          <ShieldCheck className="w-12 h-12 text-brand" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Verification Complete</h1>
          <p className="mt-2 text-muted-foreground text-sm max-w-[280px]">
            Your ID has been scanned and your identity verified successfully.
          </p>
        </div>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-6" onClick={onNext}>
        Continue
      </Button>
    </div>
  );
}
