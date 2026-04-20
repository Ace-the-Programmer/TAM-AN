import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Props {
  onNext: (phone: string) => void;
}

export function StepPhone({ onNext }: Props) {
  const [phone, setPhone] = useState("");

  const handleNext = () => {
    const savedUsers = localStorage.getItem("taman_users");
    if (savedUsers) {
      const users = JSON.parse(savedUsers);
      const exists = users.find((u: any) => u.phone === phone);
      if (exists) {
        toast.error("Account already exists with this mobile number. Please log in.");
        return;
      }
    }
    onNext(phone);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">Enter your mobile number</h1>
          <p className="mt-2 text-muted-foreground text-sm">Log in or create your member account</p>
        </div>

        <div className="mt-8 flex items-center gap-2">
          <div className="h-12 px-4 rounded-xl bg-surface flex items-center text-sm font-medium text-surface-foreground shrink-0 border border-border">
            +63
          </div>
          <Input
            type="tel"
            placeholder="9XX-XXX-XXXX"
            value={
              phone.length > 6
                ? `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`
                : phone.length > 3
                ? `${phone.slice(0, 3)}-${phone.slice(3)}`
                : phone
            }
            onChange={(e) => {
              let val = e.target.value.replace(/\D/g, '');
              if (val.length > 0 && val[0] !== '9') {
                val = val.replace(/^[^9]+/, '');
              }
              setPhone(val.slice(0, 10));
            }}
            className="h-12 rounded-xl bg-surface text-base border-border"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <Button
          variant="brand"
          size="xl"
          className="w-full"
          onClick={handleNext}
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
