import { Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  onNext: () => void;
}

export function StepWelcome({ onNext }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8">
      <div className="flex flex-col items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-brand-light flex items-center justify-center">
          <Landmark className="w-8 h-8 text-brand" strokeWidth={1.5} />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">TAM-AN BMPC</h1>
        <p className="text-muted-foreground text-base">Your cooperative. Digitally managed.</p>
      </div>

      {/* Visible on mobile only — brand panel hidden on mobile */}
      <div className="lg:hidden" />

      <Button variant="brand" size="xl" className="w-full" onClick={onNext}>
        Log in or sign up
      </Button>
    </div>
  );
}
