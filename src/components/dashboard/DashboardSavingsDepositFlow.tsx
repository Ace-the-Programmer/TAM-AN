import { useState } from "react";
import { ArrowLeft, Check, QrCode, Copy, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/logo.png";

type Step = "amount" | "scan" | "success";

const PRESET_AMOUNTS = [500, 1000, 2000, 3000, 5000, 10000];

export function DashboardSavingsDepositFlow({ 
  onBack, 
  onSuccess 
}: { 
  onBack: () => void, 
  onSuccess: (amount: number) => void 
}) {
  const [step, setStep] = useState<Step>("amount");
  const [amount, setAmount] = useState<number>(500);

  const formattedAmount = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(amount);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center p-6">
      <div className="w-full max-w-lg flex-1 flex flex-col relative pb-24">
        {step !== "success" && (
          <button
            onClick={step === "scan" ? () => setStep("amount") : onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Cancel
          </button>
        )}

        {/* --- STEP 1: AMOUNT --- */}
        {step === "amount" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-extrabold text-foreground mb-1">Make a Deposit</h1>
            <p className="text-muted-foreground mb-6">Deposit funds directly into your personal savings account.</p>

            <div className="space-y-6">

              <div className="border border-border rounded-xl p-5 bg-card space-y-4 shadow-sm">
                 <div>
                   <h2 className="font-semibold text-foreground mb-1">Deposit Amount</h2>
                   <p className="text-xs text-muted-foreground">
                     Enter the amount in Pesos (₱) you would like to deposit to your savings.
                   </p>
                 </div>
                 
                 <div className="space-y-2">
                    <Input
                      type="number"
                      min={0}
                      value={amount}
                      onChange={(e) => {
                         const val = Number(e.target.value);
                         setAmount(val < 0 ? 0 : val);
                      }}
                      className="text-lg font-bold"
                    />
                 </div>
                 
                 <div className="flex justify-between items-center pt-4 border-t border-border mt-4">
                   <span className="text-lg font-bold text-foreground">Total Deposit</span>
                   <span className="text-2xl font-extrabold text-[#16a34a] tracking-tight">₱{amount.toLocaleString()}</span>
                 </div>
              </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent pointer-events-none flex justify-center z-10">
              <div className="w-full max-w-lg pointer-events-auto">
                <Button
                  disabled={amount <= 0}
                  className="w-full h-14 rounded-full text-base font-bold bg-[#16a34a] hover:bg-[#15803d] text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-500/20"
                  onClick={() => setStep("scan")}
                >
                  Generate QR Code (₱{amount.toLocaleString()})
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* --- STEP 2: SCAN --- */}
        {step === "scan" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-extrabold text-foreground mb-1">Scan to Pay</h1>
              <p className="text-muted-foreground">Open your GCash app and scan the QR below.</p>
            </div>

            <div className="border border-border rounded-3xl bg-card p-6 w-full max-w-sm shadow-sm relative overflow-hidden flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-6">
                <img src={logo} alt="Logo" className="h-4 w-auto" />
                <span className="text-xs font-bold text-muted-foreground tracking-wider">GCASH QR</span>
              </div>

              {/* QR Image Placeholder (Mock) */}
              <div className="w-64 h-64 bg-black rounded-lg p-2 mb-6 flex flex-wrap gap-1 items-center justify-center relative shadow-inner">
                 <div className="absolute inset-0 bg-white m-1 rounded flex">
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
                <p className="text-3xl font-extrabold text-[#4b6bfb] mt-2 mb-1">
                  {formattedAmount}
                </p>
                <p className="text-xs text-muted-foreground mt-2 font-mono">Ref: MF-2026-0118</p>
              </div>
            </div>

            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mt-6">
              <Copy className="w-4 h-4" />
              Copy reference
            </button>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent flex flex-col items-center">
              <div className="w-full max-w-lg pointer-events-auto text-center">
                <Button
                  className="w-full h-14 rounded-full text-base font-bold bg-[#4b6bfb] hover:bg-[#3b5beb] text-white shadow-lg shadow-blue-500/20 mb-3"
                  onClick={() => setStep("success")}
                >
                  I've Paid — Generate Receipt
                </Button>
                <p className="text-xs text-muted-foreground pb-2">
                  Receipt will only be issued after payment is verified by the Cashier.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* --- STEP 3: SUCCESS --- */}
        {step === "success" && (
          <div className="animate-in fade-in zoom-in-95 duration-500 flex flex-col items-center pt-8">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 mb-6">
              <Check className="w-8 h-8" strokeWidth={3} />
            </div>
            
            <div className="text-center mb-8">
              <h1 className="text-2xl font-extrabold text-foreground mb-1">Payment Successful</h1>
              <p className="text-muted-foreground">Your e-receipt has been generated.</p>
            </div>

            <div className="border border-border rounded-2xl bg-card p-6 w-full max-w-sm shadow-sm relative">
              <div className="flex justify-between items-center mb-6 pb-6 border-b border-border/50">
                <img src={logo} alt="TAM-AN BMPC" className="h-5 w-auto" />
                <span className="text-[10px] uppercase font-bold text-[#4b6bfb] bg-blue-50 px-2.5 py-1 rounded-full tracking-wider">
                  PAID
                </span>
              </div>

              <div className="mb-6">
                <p className="text-xs text-muted-foreground mb-1">Amount Paid</p>
                <p className="text-3xl font-extrabold text-foreground">
                  {formattedAmount}
                </p>
              </div>

              <div className="space-y-3 pt-2 text-sm">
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

              <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-border/50">
                <Button variant="outline" className="rounded-full gap-2 font-semibold">
                  <Download className="w-4 h-4" />
                  Save
                </Button>
                <Button variant="outline" className="rounded-full gap-2 font-semibold">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent flex justify-center">
              <div className="w-full max-w-lg pointer-events-auto">
                <Button
                  className="w-full h-14 rounded-full text-base font-bold bg-[#16a34a] hover:bg-[#15803d] text-white shadow-lg shadow-green-500/20"
                  onClick={() => onSuccess(amount)}
                >
                  Done
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
