import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  onNext: (phone: string) => void;
}

export function StepPhone({ onNext }: Props) {
  const [phone, setPhone] = useState("");

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Enter your mobile number</h1>
          <p className="mt-2 text-muted-foreground text-sm">Log in or create your member account</p>
        </div>

        <div className="mt-8 flex items-center gap-2">
          <div className="h-12 px-4 rounded-xl bg-surface flex items-center text-sm font-medium text-surface-foreground shrink-0 border border-border">
            +63
          </div>
          <Input
            type="tel"
            placeholder="9XX XXX XXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-12 rounded-xl bg-surface text-base border-border"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <Button
          variant="brand"
          size="xl"
          className="w-full"
          onClick={() => onNext(phone)}
          disabled={phone.length < 10}
        >
          Continue
        </Button>
        <p className="text-xs text-center text-muted-foreground">
          By tapping Continue, you accept the{" "}
          <button className="text-brand underline">Privacy Policy</button> and{" "}
          <button className="text-brand underline">Terms and Conditions</button>
        </p>
      </div>
    </div>
  );
}
