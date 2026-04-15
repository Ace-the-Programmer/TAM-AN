import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Landmark } from "lucide-react";

interface Props {
  onNext: () => void;
}

const terms = [
  "I shall pay my subscribed shares in accordance with the schedule agreed upon.",
  "Failure to pay on the due date shall subject my account to the penalties prescribed by the cooperative.",
  "I agree to abide by the by-laws, policies, and resolutions of Tam-an BMPC.",
  "I understand that my share capital is at risk and may be reduced in case of cooperative losses.",
  "I authorize deductions from my deposits or benefits for any obligations due the cooperative.",
];

const fees = [
  { label: "Membership Fee", amount: 100 },
  { label: "Damayan Fund", amount: 50 },
  { label: "Blood Samaritan Fund", amount: 50 },
  { label: "Initial Share Capital", amount: 5000 },
  { label: "Initial Savings Deposit", amount: 500 },
];

export function StepSubscription({ onNext }: Props) {
  const [shares, setShares] = useState(50);
  const [agreed, setAgreed] = useState(false);
  const parValue = 100;
  const totalSubscription = shares * parValue;
  const totalFees = fees.reduce((s, f) => s + f.amount, 0);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center">
          <Landmark className="w-4 h-4 text-brand" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Subscription Agreement</h1>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-6 pb-4">
        <p className="text-sm text-foreground leading-relaxed">
          I, <span className="font-semibold">Member</span>, do hereby subscribe to the share capital of{" "}
          <span className="font-semibold">Tam-an Banaue Multipurpose Cooperative</span> under the following terms and conditions:
        </p>

        {/* Share Subscription */}
        <div className="border border-brand/20 bg-brand-light/50 rounded-xl p-4 space-y-3">
          <h2 className="text-base font-semibold text-foreground">Share Subscription</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="shares">Number of Shares (50–500)</Label>
              <Input
                id="shares"
                type="number"
                min={50}
                max={500}
                value={shares}
                onChange={(e) => {
                  const v = Math.max(50, Math.min(500, Number(e.target.value) || 50));
                  setShares(v);
                }}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Par Value per Share</Label>
              <p className="mt-1.5 h-9 flex items-center text-sm font-medium text-foreground">₱100.00</p>
            </div>
          </div>
          <div className="border-t border-brand/10 pt-3">
            <p className="text-sm text-muted-foreground">Total Subscription</p>
            <p className="text-2xl font-bold text-brand">
              ₱{totalSubscription.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Terms */}
        <div>
          <h2 className="text-base font-semibold text-foreground mb-3">Terms & Conditions</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground leading-relaxed">
            {terms.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </div>

        {/* Fees */}
        <div>
          <h2 className="text-base font-semibold text-foreground mb-3">Initial Fees Summary</h2>
          <div className="border border-border rounded-xl overflow-hidden">
            {fees.map((f, i) => (
              <div
                key={i}
                className={`flex justify-between px-4 py-2.5 text-sm ${
                  i < fees.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="text-foreground">{f.label}</span>
                <span className="font-medium text-foreground">
                  ₱{f.amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                </span>
              </div>
            ))}
            <div className="flex justify-between px-4 py-3 bg-muted text-sm font-semibold">
              <span className="text-foreground">Total Initial Payment</span>
              <span className="text-brand">
                ₱{totalFees.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div className="border-t border-border pt-4 mt-2 space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <Checkbox
            checked={agreed}
            onCheckedChange={(v) => setAgreed(v === true)}
            className="mt-0.5"
          />
          <span className="text-xs text-foreground leading-relaxed">
            I certify that I have read, understood, and agree to all the terms and conditions of this Subscription Agreement.
          </span>
        </label>
        <Button variant="brand" size="xl" className="w-full" disabled={!agreed} onClick={onNext}>
          Sign Agreement & Continue
        </Button>
      </div>
    </div>
  );
}
