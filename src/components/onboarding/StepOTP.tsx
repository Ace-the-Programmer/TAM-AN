import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { ChevronLeft } from "lucide-react";

interface Props {
  phone: string;
  onNext: () => void;
  onBack: () => void;
}

export function StepOTP({ phone, onNext, onBack }: Props) {
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(29);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  useEffect(() => {
    if (otp.length === 6) onNext();
  }, [otp, onNext]);

  return (
    <div className="flex flex-col h-full">
      <button onClick={onBack} className="self-start mb-4 text-foreground hover:text-brand transition-colors">
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Verify your mobile number</h1>
        <p className="mt-2 text-muted-foreground text-sm">
          Enter the code from the SMS we've sent to +63{phone}
        </p>
      </div>

      <div className="mt-8 flex justify-center">
        <InputOTP maxLength={6} value={otp} onChange={setOtp}>
          <InputOTPGroup className="gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <InputOTPSlot
                key={i}
                index={i}
                className="w-12 h-14 rounded-xl border-border bg-surface text-lg font-semibold first:rounded-l-xl last:rounded-r-xl"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {countdown > 0 ? (
          <>Request a new code in 00:{countdown.toString().padStart(2, "0")}</>
        ) : (
          <button className="text-brand font-medium" onClick={() => setCountdown(29)}>
            Request a new code
          </button>
        )}
      </p>
    </div>
  );
}
