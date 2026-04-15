import { Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IDProgressTracker } from "./IDProgressTracker";

interface Props {
  onNext: () => void;
}

export function StepIDFront({ onNext }: Props) {
  return (
    <div className="flex-1 flex flex-col w-full h-full">
      <div className="w-full text-center">
        <h1 className="text-2xl font-bold text-foreground">Scan your Government ID</h1>
        <p className="mt-2 text-muted-foreground text-sm">
          Position the front of your valid government ID inside the frame
        </p>
      </div>

      <div className="w-full mt-6">
        <IDProgressTracker currentStep={1} />
      </div>

      <div className="flex-1 flex items-center justify-center w-full">
        <div className="w-72 h-44 border-2 border-dashed border-brand rounded-2xl flex items-center justify-center">
          <Smartphone className="w-10 h-10 text-brand/40" />
        </div>
      </div>

      <div className="w-full mt-auto flex flex-col items-center gap-3">
        <Button variant="brand" size="xl" className="w-full" onClick={onNext}>
          Use Webcam
        </Button>
        <button className="text-sm text-brand font-medium hover:underline" onClick={onNext}>
          or Upload a file from your computer
        </button>
      </div>
    </div>
  );
}
