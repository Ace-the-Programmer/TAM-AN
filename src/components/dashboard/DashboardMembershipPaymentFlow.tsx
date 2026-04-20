import { useState } from "react";
import { ArrowLeft, Check, QrCode, Copy, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/logo.png";

type Step = "amount" | "scan" | "success";

const PRESET_AMOUNTS = [500, 1000, 2000, 3000, 5000, 10000];

export function DashboardMembershipPaymentFlow({ 
  onBack, 
  onSuccess,
  defaultShares = 0,
  hasPaidInitial = false
}: { 
  onBack: () => void, 
  onSuccess: (amount: number) => void,
  defaultShares?: number,
  hasPaidInitial?: boolean
}) {
  const [step, setStep] = useState<Step>("amount");
  const [includeInitialFees, setIncludeInitialFees] = useState(!hasPaidInitial);
  const [sharesToPay, setSharesToPay] = useState<number | "">(defaultShares);
  const [amountError, setAmountError] = useState("");

  const ALREADY_PAID_INITIAL = hasPaidInitial;
  const initialFees = 700;
  const totalPayment = (includeInitialFees && !hasPaidInitial ? initialFees : 0) + ((Number(sharesToPay) || 0) * 100);

  const formattedAmount = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(totalPayment);

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col items-center p-4 sm:p-6">
      <div className="w-full max-w-lg flex-1 flex flex-col relative pb-2 sm:pb-4">
        {step !== "success" && (
          <button
            onClick={step === "scan" ? () => setStep("amount") : onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 sm:mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Cancel
          </button>
        )}

        {/* --- STEP 1: AMOUNT --- */}
        {step === "amount" && (
          <>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col flex-1 w-full">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-1">Make a Payment</h1>
            <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">Complete your initial fees or add to your share capital.</p>

            <div className="space-y-3 sm:space-y-6">

              {!hasPaidInitial && (
              <div 
                className="border border-border rounded-xl p-3 sm:p-5 bg-card shadow-sm cursor-pointer hover:border-brand/50 transition-colors"
                onClick={() => setIncludeInitialFees(!includeInitialFees)}
              >
                 <div className="flex items-start gap-3 sm:gap-4">
                   <div className="pt-1">
                     <input 
                       type="checkbox" 
                       className="w-5 h-5 rounded border-gray-300 text-[#4b6bfb] cursor-pointer pointer-events-none accent-[#4b6bfb]"
                       checked={includeInitialFees}
                       readOnly
                     />
                   </div>
                   <div>
                     <h2 className="font-semibold text-foreground">Include Initial Fees (₱700.00)</h2>
                     <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                       Membership Fee (₱100), Damayan Fund (₱50), Blood Samaritan (₱50), Initial Savings Deposit (₱500).
                     </p>
                   </div>
                 </div>
              </div>
              )}

              <div className="border border-border rounded-xl p-4 sm:p-5 bg-card space-y-3 sm:space-y-4 shadow-sm">
                 <div>
                   <h2 className="font-semibold text-foreground mb-1">Share Capital Payment Today</h2>
                   <p className="text-[11px] sm:text-xs text-muted-foreground leading-tight sm:leading-normal">
                     You may pay your share capital later, or you can pay its partial or full amount now. By paying at least ₱5,000 to the cooperative, you will be queued to become an approved Regular Member.
                   </p>
                 </div>
                 
                 <div className="space-y-2">
                    <Input
                      type="number"
                      min={0}
                      value={sharesToPay}
                      onChange={(e) => {
                         if (e.target.value === "") {
                           setSharesToPay("");
                           return;
                         }
                         const val = Number(e.target.value);
                         setSharesToPay(val < 0 ? 0 : val);
                      }}
                      className="text-lg font-bold"
                    />
                 </div>
                 
                  <div className="flex justify-between items-center pt-3 sm:pt-4 border-t border-border mt-3 sm:mt-4">
                   <span className="text-base sm:text-lg font-bold text-foreground">Total Payment</span>
                   <span className="text-xl sm:text-2xl font-extrabold text-[#4b6bfb] tracking-tight">₱{totalPayment.toLocaleString()}</span>
                 </div>
              </div>
            </div>
          </div>
          <div className="mt-auto pt-4 sm:pt-8 w-full flex justify-center">
            <div className="w-full max-w-lg w-full mx-auto animate-in fade-in duration-500">
              <Button
                disabled={totalPayment <= 0}
                className="w-full h-12 sm:h-14 rounded-full text-sm sm:text-base font-bold bg-[#4b6bfb] hover:bg-[#3b5beb] text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
                onClick={() => setStep("scan")}
              >
                Generate QR Code (₱{totalPayment.toLocaleString()})
              </Button>
            </div>
          </div>
        </>
      )}

        {/* --- STEP 2: SCAN --- */}
        {step === "scan" && (
          <>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center flex-1 w-full">
            <div className="text-center mb-3 sm:mb-8">
              <h1 className="text-xl sm:text-3xl font-extrabold text-foreground mb-1">Scan to Pay</h1>
              <p className="text-[13px] sm:text-base text-muted-foreground">Open your GCash app and scan the QR below.</p>
            </div>

            <div className="border border-border rounded-3xl bg-card p-3 sm:p-6 w-full max-w-sm shadow-sm relative overflow-hidden flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-3 sm:mb-6">
                <img src={logo} alt="Logo" className="h-4 w-auto" />
                <span className="text-xs font-bold text-muted-foreground tracking-wider">GCASH QR</span>
              </div>

              {/* QR Image Placeholder (Mock) */}
              <div className="w-36 h-36 sm:w-64 sm:h-64 bg-black rounded-lg p-2 mb-3 sm:mb-6 flex flex-wrap gap-1 items-center justify-center relative shadow-inner shrink-0">
                 <div className="absolute inset-0 bg-white m-1 rounded flex shrink-0">
                   {/* Mock checkerboard pattern for QR visual */}
                   <svg width="100%" height="100%" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                      <pattern id="qr" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                        <rect x="0" y="0" width="5" height="5" fill="black" />
                        <rect x="5" y="5" width="5" height="5" fill="black" />
                      </pattern>
                      <rect x="0" y="0" width="100" height="100" fill="url(#qr)" />
                      {/* Position markers */}
                      <rect x="5" y="5" width="20" height="20" fill="white" />
                      <rect x="7" y="7" width="16" height="16" fill="transparent" stroke="black" strokeWidth="3" />
                      <rect x="11" y="11" width="8" height="8" fill="black" />
                      
                      <rect x="75" y="5" width="20" height="20" fill="white" />
                      <rect x="77" y="7" width="16" height="16" fill="transparent" stroke="black" strokeWidth="3" />
                      <rect x="81" y="11" width="8" height="8" fill="black" />
                      
                      <rect x="5" y="75" width="20" height="20" fill="white" />
                      <rect x="7" y="77" width="16" height="16" fill="transparent" stroke="black" strokeWidth="3" />
                      <rect x="11" y="81" width="8" height="8" fill="black" />
                   </svg>
                 </div>
              </div>

              <div className="text-center space-y-1">
                <p className="text-sm text-muted-foreground">Pay to</p>
                <p className="font-bold text-foreground">TAM-AN BANAUE MPC</p>
                <p className="text-xl sm:text-3xl font-extrabold text-[#4b6bfb] mt-1 mb-1">
                  {formattedAmount}
                </p>
                <p className="text-[11px] sm:text-xs text-muted-foreground mt-1 font-mono">Ref: MF-2026-0118</p>
              </div>
            </div>

            <button className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground mt-3 sm:mt-6">
              <Copy className="w-4 h-4" />
              Copy reference
            </button>
          </div>
          <div className="mt-auto pt-2 sm:pt-8 w-full flex flex-col items-center">
            <div className="w-full max-w-lg w-full mx-auto text-center animate-in fade-in duration-500">
              <Button
                className="w-full h-11 sm:h-14 rounded-full text-sm sm:text-base font-bold bg-[#4b6bfb] hover:bg-[#3b5beb] text-white shadow-lg shadow-blue-500/20 mb-2 sm:mb-3"
                onClick={() => setStep("success")}
              >
                I've Paid — Generate Receipt
              </Button>
              <p className="text-[10px] sm:text-xs text-muted-foreground pb-1 sm:pb-2 leading-tight px-4">
                Receipt will only be issued after payment is verified by the Cashier.
              </p>
            </div>
          </div>
        </>
      )}

        {/* --- STEP 3: SUCCESS --- */}
        {step === "success" && (
          <>
            <div className="animate-in fade-in zoom-in-95 duration-500 flex flex-col items-center pt-8 flex-1 w-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 mb-4 sm:mb-6 shrink-0">
              <Check className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={3} />
            </div>
            
            <div className="text-center mb-6 sm:mb-8 shrink-0">
              <h1 className="text-xl sm:text-2xl font-extrabold text-foreground mb-1">Payment Successful</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Your e-receipt has been generated.</p>
            </div>

            <div className="border border-border rounded-2xl bg-card p-4 sm:p-6 w-full max-w-sm shadow-sm relative min-h-0 overflow-y-auto">
              <div className="flex justify-between items-center mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-border/50">
                <img src={logo} alt="TAM-AN BMPC" className="h-5 w-auto" />
                <span className="text-[10px] uppercase font-bold text-[#4b6bfb] bg-blue-50 px-2.5 py-1 rounded-full tracking-wider">
                  PAID
                </span>
              </div>

              <div className="mb-4 sm:mb-6">
                <p className="text-xs text-muted-foreground mb-1">Amount Paid</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  {formattedAmount}
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3 pt-1 sm:pt-2 text-[13px] sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Transaction ID</span>
                  <span className="font-medium text-foreground">TXN-34660667</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference</span>
                  <span className="font-medium text-foreground">MF-2026-0118</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment for</span>
                  <span className="font-medium text-foreground">Pay Membership Fee</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date & Time</span>
                  <span className="font-medium text-foreground">
                    {new Date().toLocaleString("en-US", {
                      month: "numeric",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Method</span>
                  <span className="font-medium text-foreground">GCash QR</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="font-bold text-foreground">Completed</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4 sm:mt-8 pt-4 sm:pt-6 border-t border-border/50">
                <Button variant="outline" className="rounded-full gap-2 font-semibold text-xs sm:text-sm h-9 sm:h-10">
                  <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                  Save
                </Button>
                <Button variant="outline" className="rounded-full gap-2 font-semibold text-xs sm:text-sm h-9 sm:h-10">
                  <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                  Share
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-4 sm:pt-8 w-full flex justify-center shrink-0">
            <div className="w-full max-w-lg w-full mx-auto animate-in fade-in duration-500">
              <Button
                className="w-full h-12 sm:h-14 rounded-full text-sm sm:text-base font-bold bg-[#4b6bfb] hover:bg-[#3b5beb] text-white shadow-lg shadow-blue-500/20"
                onClick={() => onSuccess(totalPayment)}
              >
                Done
              </Button>
            </div>
          </div>
        </>
      )}
      </div>
    </div>
  );
}


