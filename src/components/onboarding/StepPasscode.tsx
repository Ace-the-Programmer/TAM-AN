import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  onNext: (passcode: string) => void;
}

export function StepPasscode({ onNext }: Props) {
  const [code, setCode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 4);
    setCode(val);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8">
      <div className="flex flex-col items-center gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Create a Passcode</h1>
        <p className="text-muted-foreground text-sm">Enter a 4-digit passcode to secure your account.</p>
      </div>

      {/* Dots */}
      <div className="flex gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-5 h-5 rounded-full border-2 transition-all duration-200 ${
              i < code.length
                ? "bg-brand border-brand scale-110"
                : "border-muted-foreground/40 bg-transparent"
            }`}
          />
        ))}
      </div>

      {/* Hidden input */}
      <input
        ref={inputRef}
        type="password"
        inputMode="numeric"
        maxLength={4}
        value={code}
        onChange={handleChange}
        className="sr-only"
        aria-label="Passcode input"
      />

      {/* Clickable area to refocus */}
      <button
        type="button"
        onClick={() => inputRef.current?.focus()}
        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        Tap here and type your passcode
      </button>

      <Button
        variant="brand"
        size="xl"
        className="w-full max-w-xs"
        disabled={code.length < 4}
        onClick={() => onNext(code)}
      >
        Continue
      </Button>
    </div>
  );
}
