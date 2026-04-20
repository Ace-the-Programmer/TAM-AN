import React, { useState } from "react";
import { ArrowLeft, Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Step = 1 | 2 | 3 | 4 | 5;

const steps = [
  { label: "Loan Info", step: 1 },
  { label: "Details", step: 2 },
  { label: "Income", step: 3 },
  { label: "Expenses", step: 4 },
];

function LoanProgressTracker({ currentStep }: { currentStep: Step }) {
  return (
    <div className="flex items-center justify-between w-full max-w-[320px] mx-auto mb-6">
      {steps.map(({ label, step }, i) => {
        const isComplete = step < currentStep;
        const isActive = step === currentStep;

        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5 min-w-[50px] sm:min-w-[70px]">
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold transition-all ${
                  isComplete
                    ? "bg-brand-light text-brand"
                    : isActive
                      ? "bg-brand text-brand-foreground"
                      : "bg-surface text-muted-foreground border border-border"
                }`}
              >
                {isComplete ? <Check className="w-4 h-4" /> : step}
              </div>
              <span className="text-[10px] sm:text-xs text-muted-foreground font-medium text-center">{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-1 mb-5 ${isComplete ? "bg-brand" : "bg-border"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function DashboardLoanApplicationFlow({ 
  onBack, 
  onSuccess 
}: { 
  onBack: () => void, 
  onSuccess: () => void 
}) {
  const [step, setStep] = useState<Step>(1);

  // Form states can be added here as needed...
  
  const handleNext = () => {
    if (step < 5) setStep((prev) => (prev + 1) as Step);
  };

  const handlePrevious = () => {
    if (step > 1) setStep((prev) => (prev - 1) as Step);
  };

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col items-center p-4 sm:p-6">
      <div className="w-full max-w-lg flex-1 flex flex-col relative pb-2 sm:pb-4">
        {step !== 5 && (
          <button
            onClick={step === 1 ? onBack : handlePrevious}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 sm:mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 1 ? "Cancel Application" : "Back"}
          </button>
        )}

        {step !== 5 && <LoanProgressTracker currentStep={step} />}

        {/* --- STEP 1: Loan & Personal Info --- */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">Loan Information</h1>
            <p className="text-sm text-muted-foreground mb-6">Enter details about the loan you are applying for.</p>
            
            <div className="space-y-4 flex-1 overflow-y-auto pr-1 -mr-1 pb-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label>Date of Membership</Label>
                  <Input type="date" className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Amount of Loan Applied (₱)</Label>
                  <Input type="number" min={0} placeholder="e.g. 50000" className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Purpose of Loan</Label>
                  <Input placeholder="Enter purpose" className="mt-1.5" />
                </div>
                <div>
                  <Label>Type of Loan</Label>
                  <Select>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regular">Regular</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Term of Loan</Label>
                  <Input placeholder="e.g. 12 months" className="mt-1.5" />
                </div>
                <div>
                  <Label>Average Monthly Income</Label>
                  <Input type="number" min={0} placeholder="Enter amount" className="mt-1.5" />
                </div>
                <div>
                  <Label>TIN No.</Label>
                  <Input placeholder="Enter TIN" className="mt-1.5" />
                </div>

                <div className="sm:col-span-2 mt-4 pt-4 border-t border-border">
                  <h3 className="font-semibold mb-3">Applicant's Information</h3>
                </div>
                <div className="sm:col-span-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Enter full name" className="mt-1.5" />
                </div>
                <div>
                  <Label>Nickname (Alyas)</Label>
                  <Input placeholder="Nickname" className="mt-1.5" />
                </div>
                <div>
                  <Label>Date of Birth</Label>
                  <Input type="date" className="mt-1.5" />
                </div>
                <div>
                  <Label>Age</Label>
                  <Input type="number" className="mt-1.5" />
                </div>
                <div>
                  <Label>Civil Status</Label>
                  <Select>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married">Married</SelectItem>
                      <SelectItem value="widowed">Widowed</SelectItem>
                      <SelectItem value="separated">Separated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>No. of Children</Label>
                  <Input type="number" min={0} className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Present Address</Label>
                  <Input placeholder="Present address" className="mt-1.5" />
                </div>
                <div>
                  <Label>Length of Stay</Label>
                  <Input placeholder="e.g. 5 years" className="mt-1.5" />
                </div>
              </div>
            </div>
            
            <Button variant="brand" size="xl" className="w-full mt-4" onClick={handleNext}>
              Next Step
            </Button>
          </div>
        )}

        {/* --- STEP 2: Employment & Spouse Info --- */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">Employment & Spouse Info</h1>
            <p className="text-sm text-muted-foreground mb-6">Details about employment, business, and spouse.</p>

            <div className="space-y-4 flex-1 overflow-y-auto pr-1 -mr-1 pb-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label>Previous Address (If applicable)</Label>
                  <Input placeholder="Previous Address" className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Business Address</Label>
                  <Input placeholder="Business Address" className="mt-1.5" />
                </div>
                <div>
                  <Label>Kind of Business</Label>
                  <Input placeholder="Nature of business" className="mt-1.5" />
                </div>
                <div>
                  <Label>Length of Operation</Label>
                  <Input placeholder="e.g. 3 years" className="mt-1.5" />
                </div>
                <div>
                  <Label>Income from Business</Label>
                  <Input type="number" className="mt-1.5" />
                </div>
                <div>
                  <Label>Place of Birth</Label>
                  <Input placeholder="Place of birth" className="mt-1.5" />
                </div>
                <div>
                  <Label>Source of Income</Label>
                  <Input placeholder="Primary source" className="mt-1.5" />
                </div>
                <div>
                  <Label>Mode of Payment</Label>
                  <Input placeholder="e.g. Cash, Check" className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Membership in another Coop/Bank</Label>
                  <Input placeholder="List coops/banks" className="mt-1.5" />
                </div>

                <div className="sm:col-span-2 mt-4 pt-4 border-t border-border">
                  <h3 className="font-semibold mb-3">Spouse Details (If married)</h3>
                </div>
                <div className="sm:col-span-2">
                  <Label>Spouse's Name</Label>
                  <Input placeholder="Full Name" className="mt-1.5" />
                </div>
                <div>
                  <Label>Date of Birth</Label>
                  <Input type="date" className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Spouse Present Address</Label>
                  <Input placeholder="Address" className="mt-1.5" />
                </div>
                <div>
                  <Label>Length of Stay</Label>
                  <Input placeholder="e.g. 5 years" className="mt-1.5" />
                </div>
              </div>
            </div>

            <Button variant="brand" size="xl" className="w-full mt-4" onClick={handleNext}>
              Next Step
            </Button>
          </div>
        )}

        {/* --- STEP 3: Cash Flow (Income) --- */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">Cash Flow - Income</h1>
            <p className="text-sm text-muted-foreground mb-6">Enter your gross monthly income sources.</p>

            <div className="space-y-4 flex-1 overflow-y-auto pr-1 -mr-1 pb-4">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-sm mb-3 text-brand">Income from Business</h3>
                  <div className="space-y-3">
                     <div className="flex items-center gap-2">
                        <Label className="w-6">A</Label>
                        <Input type="number" min={0} placeholder="0" className="flex-1" />
                     </div>
                     <div className="flex items-center gap-2">
                        <Label className="w-6">B</Label>
                        <Input type="number" min={0} placeholder="0" className="flex-1" />
                     </div>
                     <div className="flex items-center gap-2">
                        <Label className="w-6">C</Label>
                        <Input type="number" min={0} placeholder="0" className="flex-1" />
                     </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-sm mb-3 text-brand">Salary (Spouse / Children)</h3>
                  <div className="space-y-3">
                     <div className="flex items-center gap-2">
                        <Label className="w-6">A</Label>
                        <Input type="number" min={0} placeholder="0" className="flex-1" />
                     </div>
                     <div className="flex items-center gap-2">
                        <Label className="w-6">B</Label>
                        <Input type="number" min={0} placeholder="0" className="flex-1" />
                     </div>
                     <div className="flex items-center gap-2">
                        <Label className="w-6">C</Label>
                        <Input type="number" min={0} placeholder="0" className="flex-1" />
                     </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-sm mb-3 text-brand">Other Sources</h3>
                  <div className="space-y-3">
                     <div>
                       <Label>Rental Properties</Label>
                       <Input type="number" min={0} placeholder="0" className="mt-1" />
                     </div>
                     <div>
                       <Label>Family Member/s Abroad</Label>
                       <Input type="number" min={0} placeholder="0" className="mt-1" />
                     </div>
                     <div>
                       <Label>Pension</Label>
                       <Input type="number" min={0} placeholder="0" className="mt-1" />
                     </div>
                     <div>
                       <Label>Others</Label>
                       <Input type="number" min={0} placeholder="0" className="mt-1" />
                     </div>
                  </div>
                </div>

                <div className="border-t border-border pt-4 mt-2">
                  <div className="flex justify-between items-center bg-brand-light p-4 rounded-xl">
                    <span className="font-bold text-brand">GRAND TOTAL (INCOME)</span>
                    <span className="text-xl font-bold">₱0.00</span>
                  </div>
                </div>
              </div>
            </div>

            <Button variant="brand" size="xl" className="w-full mt-4" onClick={handleNext}>
              Next Step
            </Button>
          </div>
        )}

        {/* --- STEP 4: Cash Flow (Expenses) --- */}
        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">Cash Flow - Expenses</h1>
            <p className="text-sm text-muted-foreground mb-6">Enter your monthly family expenses.</p>

            <div className="space-y-4 flex-1 overflow-y-auto pr-1 -mr-1 pb-4">
               <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label>Food</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Shelter</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Tuition Fee</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Allowance</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Transportation</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Electricity</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Water Supply</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Mandatory Contributions (SSS, Philhealth, etc.)</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Loan amortization schedule</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>
                  <div>
                    <Label>Tax applicable / Others</Label>
                    <Input type="number" min={0} placeholder="0" className="mt-1" />
                  </div>

                  <div className="border-t border-border pt-4 mt-2">
                    <div className="flex justify-between items-center bg-destructive/10 text-destructive p-4 rounded-xl">
                      <span className="font-bold">GRAND TOTAL (EXPENSES)</span>
                      <span className="text-xl font-bold">₱0.00</span>
                    </div>
                  </div>
                  
                  <div className="mt-2">
                    <div className="flex justify-between items-center bg-green-50 text-green-700 border border-green-200 p-4 rounded-xl">
                      <span className="font-bold">NET CASH FLOW</span>
                      <span className="text-xl font-bold">₱0.00</span>
                    </div>
                  </div>
               </div>
            </div>

            <Button variant="brand" size="xl" className="w-full mt-4" onClick={handleNext}>
              Submit Application
            </Button>
          </div>
        )}

        {/* --- STEP 5: SUCCESS --- */}
        {step === 5 && (
          <div className="animate-in fade-in zoom-in-95 duration-500 flex flex-col items-center pt-12 flex-1 text-center">
             <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-brand mb-6 shrink-0">
               <ShieldCheck className="w-8 h-8" strokeWidth={2.5} />
             </div>
             
             <h1 className="text-2xl font-bold text-foreground mb-2">Application Submitted!</h1>
             <p className="text-muted-foreground mb-8 text-sm px-4">
               Your loan application has been submitted successfully and is pending approval by the management.
             </p>

             <div className="border border-border rounded-xl p-5 bg-card/50 shadow-sm w-full max-w-sm mb-auto">
                <p className="text-xs text-muted-foreground mb-2">Authority to Conduct CI/BI</p>
                <p className="text-[11px] leading-relaxed text-muted-foreground text-left">
                  By submitting this form, you authorize TAM-AN BMPC to validate the provided information and obtain additional details for purposes of this loan application.
                </p>
             </div>

             <Button variant="brand" size="xl" className="w-full mt-8" onClick={onSuccess}>
                Back to Dashboard
             </Button>
          </div>
        )}

      </div>
    </div>
  );
}
