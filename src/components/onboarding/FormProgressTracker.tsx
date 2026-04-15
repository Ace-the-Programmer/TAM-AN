import { Check } from "lucide-react";

interface Props {
  currentStep: 1 | 2 | 3;
}

const steps = [
  { label: "Personal", step: 1 },
  { label: "Address", step: 2 },
  { label: "Beneficiaries", step: 3 },
];

export function FormProgressTracker({ currentStep }: Props) {
  return (
    <div className="flex items-center justify-between w-full max-w-[320px] mx-auto">
      {steps.map(({ label, step }, i) => {
        const isComplete = step < currentStep;
        const isActive = step === currentStep;

        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5 min-w-[60px]">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  isComplete
                    ? "bg-brand-light text-brand"
                    : isActive
                      ? "bg-brand text-brand-foreground"
                      : "bg-surface text-muted-foreground border border-border"
                }`}
              >
                {isComplete ? <Check className="w-4 h-4" /> : step}
              </div>
              <span className="text-xs text-muted-foreground font-medium text-center">{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-8 sm:w-12 h-0.5 mx-1 mb-5 ${isComplete ? "bg-brand" : "bg-border"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
