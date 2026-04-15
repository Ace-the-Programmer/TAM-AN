import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IDProgressTracker } from "./IDProgressTracker";

interface Props {
  onNext: () => void;
}

export function StepSelfie({ onNext }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-foreground">Selfie Liveness Check</h1>
        <p className="mt-2 text-muted-foreground text-sm">
          Take a selfie to verify your identity. Follow the on-screen prompts.
        </p>

        <div className="mt-6">
          <IDProgressTracker currentStep={3} />
        </div>

        <div className="mt-10 flex items-center justify-center">
          <div className="w-56 h-56 border-2 border-dashed border-brand rounded-full flex items-center justify-center">
            <Camera className="w-10 h-10 text-brand/40" />
          </div>
        </div>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-8" onClick={onNext}>
        Take Selfie
      </Button>
    </div>
  );
}
