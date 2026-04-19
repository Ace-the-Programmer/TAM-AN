import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormProgressTracker } from "./FormProgressTracker";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export function StepUpload({ onNext, onBack }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Upload Requirements</h1>
        <p className="text-muted-foreground text-sm mt-1 mb-6">Please upload the required documents.</p>
        <FormProgressTracker currentStep={3} />
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-4 sm:space-y-6 pb-4 pt-2">
        
        {/* Document 1: 2x2 ID Picture */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">1. 2x2 ID Picture</h2>
          <div className="border-2 border-dashed border-border rounded-xl p-4 sm:p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-light flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-105 transition-transform">
              <Upload className="w-5 h-5 sm:w-6 sm:h-6 text-brand" />
            </div>
            <p className="text-sm font-medium text-foreground">Click to upload or drag and drop</p>
            <p className="text-xs text-muted-foreground mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
          </div>
        </div>

        {/* Document 2: Birth Certificate */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">2. Copy of Birth Certificate (PSA/NSO)</h2>
          <div className="border-2 border-dashed border-border rounded-xl p-4 sm:p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brand-light flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-105 transition-transform">
              <Upload className="w-5 h-5 sm:w-6 sm:h-6 text-brand" />
            </div>
            <p className="text-sm font-medium text-foreground">Click to upload or drag and drop</p>
            <p className="text-xs text-muted-foreground mt-1">PDF, JPG or PNG (max. 10MB)</p>
          </div>
        </div>

      </div>

      <div className="flex gap-3 mt-4">
        <Button variant="outline" size="xl" className="flex-1 rounded-full" onClick={onBack}>
          Back
        </Button>
        <Button variant="brand" size="xl" className="flex-1" onClick={onNext}>
          Submit Documents
        </Button>
      </div>
    </div>
  );
}
