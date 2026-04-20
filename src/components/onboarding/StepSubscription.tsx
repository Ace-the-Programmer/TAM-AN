import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";

interface Props {
  onNext: (sharePayment: number) => void;
  onBack?: () => void;
}

export function StepSubscription({ onNext, onBack }: Props) {
  const [shares, setShares] = useState<string>("50");
  const [sharePayment, setSharePayment] = useState<string>("0");
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [amountError, setAmountError] = useState("");

  const numShares = shares === "" ? 0 : Number(shares);
  const numSharePayment = sharePayment === "" ? 0 : Number(sharePayment);

  const membershipFee = 100;
  const damayanFund = 50;
  const bloodSamaritan = 50;
  const initSavings = 500;
  const fixedFees = membershipFee + damayanFund + bloodSamaritan + initSavings;

  const totalSubscription = numShares * 100;
  const totalPayment = fixedFees + (numSharePayment * 100);

  return (
    <div className="flex flex-col h-full w-full max-w-lg mx-auto relative pb-8">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Cancel
        </button>
      )}

      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-foreground mb-1">Subscription Agreement</h1>
        <p className="text-muted-foreground mb-8">Subscribe to the share capital and pay your initial fees.</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-6 pb-28">
        <div className="border border-border rounded-xl p-5 bg-card space-y-4 shadow-sm">
           <h2 className="font-semibold text-foreground">Share Subscription</h2>
           <div className="space-y-2">
              <label className="text-sm font-medium">Number of Shares (50-500)</label>
              <Input
                type="text"
                inputMode="numeric"
                value={shares}
                className="text-lg font-bold"
                onChange={(e) => {
                   const val = e.target.value.replace(/\D/g, "");
                   setShares(val);
                   const numVal = Number(val);
                   if (val !== "" && (numVal < 50 || numVal > 500)) {
                     setAmountError("Shares must be between 50 and 500.");
                   } else {
                     setAmountError("");
                   }
                }}
              />
              {shares === "" ? (
                 <p className="text-xs text-destructive mt-1">This field is required.</p>
              ) : amountError ? (
                 <p className="text-xs text-destructive mt-1">{amountError}</p>
              ) : null}
           </div>
           
           <div className="flex justify-between text-sm">
             <span className="text-muted-foreground">Par Value per Share</span>
             <span className="font-medium">₱100.00</span>
           </div>
           <div className="flex justify-between text-sm pt-4 border-t border-border">
             <span className="font-semibold text-foreground">Total Subscription</span>
             <span className="font-bold text-[#4b6bfb]">₱{totalSubscription.toLocaleString()}</span>
           </div>
        </div>

        <div className="border border-border rounded-xl p-5 bg-card space-y-4 shadow-sm">
           <h2 className="font-semibold text-foreground">Initial Fees Summary</h2>
           <div className="space-y-3 text-sm">
             <div className="flex justify-between">
               <span className="text-muted-foreground">Membership Fee</span>
               <span className="font-medium">₱{membershipFee.toFixed(2)}</span>
             </div>
             <div className="flex justify-between">
               <span className="text-muted-foreground">Damayan Fund</span>
               <span className="font-medium">₱{damayanFund.toFixed(2)}</span>
             </div>
             <div className="flex justify-between">
               <span className="text-muted-foreground">Blood Samaritan Fund</span>
               <span className="font-medium">₱{bloodSamaritan.toFixed(2)}</span>
             </div>
             <div className="flex justify-between">
               <span className="text-muted-foreground">Initial Savings Deposit</span>
               <span className="font-medium">₱{initSavings.toFixed(2)}</span>
             </div>
             <div className="flex justify-between pt-4 border-t border-border">
               <span className="font-semibold text-foreground">Initial Payment Due Today</span>
               <span className="font-bold">₱{fixedFees.toFixed(2)}</span>
             </div>
           </div>
        </div>

        <div className="border border-border rounded-xl p-5 bg-card space-y-4 shadow-sm">
           <div>
             <h2 className="font-semibold text-foreground mb-1">Share Capital Payment Today</h2>
             <p className="text-xs text-muted-foreground">
               You may pay your share capital later, or you can pay its partial or full amount now. By paying at least ₱5,000 to the cooperative, you will be queued to become an approved Regular Member.
             </p>
           </div>
           
            <div className="space-y-2">
              <Input
                type="text"
                inputMode="numeric"
                value={sharePayment}
                onChange={(e) => {
                  let val = e.target.value.replace(/\D/g, "");
                  setSharePayment(val);
                }}
                onBlur={() => {
                   const val = Number(sharePayment);
                   if (val > numShares) {
                     setSharePayment(numShares.toString());
                   }
                }}
                className="text-lg font-bold"
              />
              {numSharePayment > numShares && (
                <p className="text-xs text-destructive mt-1">Payment cannot exceed your total subscribed shares ({numShares}).</p>
              )}
            </div>
           
           <div className="flex justify-between items-center pt-4 border-t border-border">
             <span className="text-lg font-bold text-foreground">Total Payment</span>
             <span className="text-xl sm:text-2xl font-extrabold text-[#4b6bfb] tracking-tight">₱{totalPayment.toLocaleString()}</span>
           </div>
        </div>

        <div className="bg-muted/30 rounded-xl p-5 flex items-start gap-3 border border-border/50">
           <div className="pt-0.5">
             <input 
               type="checkbox" 
               className="w-5 h-5 rounded border-gray-300 text-[#4b6bfb] focus:ring-[#4b6bfb] cursor-pointer accent-[#4b6bfb]" 
               checked={termsAgreed} 
               onChange={(e) => setTermsAgreed(e.target.checked)} 
             />
           </div>
           <div className="text-xs text-muted-foreground space-y-2 leading-relaxed">
             <p className="font-bold text-foreground">Terms & Conditions</p>
             <p>I shall pay my subscribed shares in accordance with the schedule agreed upon.</p>
             <p>Failure to pay on the due date shall subject my account to the penalties prescribed by the cooperative.</p>
             <p>I agree to abide by the by-laws, policies, and resolutions of Tam-an BMPC.</p>
             <p>I understand that my share capital is at risk and may be reduced in case of cooperative losses.</p>
             <p>I authorize deductions from my deposits or benefits for any obligations due the cooperative.</p>
           </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 w-full z-10 pt-4 bg-background">
        <div className="w-full flex flex-col items-center">
          <Button
            disabled={!termsAgreed || amountError !== "" || shares === "" || numShares < 50 || numShares > 500 || sharePayment === "" || numSharePayment > numShares}
            className="w-full h-12 rounded-full text-base font-bold bg-[#4b6bfb] hover:bg-[#3b5beb] text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
            onClick={() => {
              localStorage.setItem("onboarding_share_payment", numSharePayment.toString());
              onNext(numSharePayment);
            }}
          >
            Sign Agreement & Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
