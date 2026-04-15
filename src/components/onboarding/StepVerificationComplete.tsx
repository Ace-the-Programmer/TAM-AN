import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IDProgressTracker } from "./IDProgressTracker";

interface Props {
  onNext: () => void;
}

export function StepVerificationComplete({ onNext }: Props) {
  return (
    <div className="flex-1 flex flex-col w-full h-full items-center">
      <div className="w-full mb-8">
        <IDProgressTracker currentStep={3} />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-28 h-28 rounded-full bg-brand-light flex items-center justify-center mb-8">
          <ShieldCheck className="w-14 h-14 text-brand" />
        </div>
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold text-foreground">Verification Complete</h1>
          <p className="text-muted-foreground text-sm max-w-[280px]">
            Your ID has been scanned and your identity verified successfully.
          </p>
        </div>
      </div>

      <div className="w-full mt-auto">
        <Button variant="brand" size="xl" className="w-full" onClick={onNext}>
          Continue
        </Button>
      </div>
    </div>
  );
}
