import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

interface Props {
  onNext: () => void;
}

export function StepWelcome({ onNext }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8">
      <div className="flex flex-col items-center gap-5">
        <img src={logo} alt="TAM-AN BMPC Logo" className="h-14 w-auto" />
        <p className="text-muted-foreground text-sm text-center max-w-[380px] leading-relaxed">
          TAM-AN BMPC is a multipurpose cooperative duly registered with the Cooperative Development Authority. Our Head Office is strategically located in Poblacion South, Solano, Nueva Vizcaya. The cooperative was founded in 1991 by Mr. Jose D. Tomas Sr.
        </p>
      </div>

      <Button variant="brand" size="xl" className="w-full" onClick={onNext}>
        Log in or sign up
      </Button>
    </div>
  );
}
