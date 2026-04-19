import { Button } from "@/components/ui/button";

interface Props {
  onLogin: () => void;
  onSignUp: () => void;
}

export function StepWelcome({ onLogin, onSignUp }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8">
      <div className="flex flex-col items-center gap-5">
        <p className="text-muted-foreground text-sm text-center max-w-[380px] leading-relaxed">
          TAM-AN BMPC is a multipurpose cooperative duly registered with the Cooperative Development Authority. Our Head Office is strategically located in Poblacion South, Solano, Nueva Vizcaya. The cooperative was founded in 1991 by Mr. Jose D. Tomas Sr.
        </p>
      </div>

      <div className="w-full flex flex-col gap-3 mt-4">
        <Button variant="brand" size="xl" className="w-full rounded-full" onClick={onLogin}>
          Log in to your account
        </Button>
        <Button variant="outline" size="xl" className="w-full rounded-full" onClick={onSignUp}>
          Create an Account
        </Button>
      </div>
    </div>
  );
}
