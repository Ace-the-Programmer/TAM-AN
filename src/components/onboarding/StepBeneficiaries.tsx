import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormProgressTracker } from "./FormProgressTracker";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

function BeneficiaryCard({ num }: { num: number }) {
  return (
    <div className="border border-border rounded-xl p-4 space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Beneficiary {num}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <Label htmlFor={`b${num}-name`}>Full Name</Label>
          <Input id={`b${num}-name`} placeholder="Enter full name" className="mt-1" />
        </div>
        <div>
          <Label htmlFor={`b${num}-relation`}>Relationship</Label>
          <Input id={`b${num}-relation`} placeholder="Enter relationship" className="mt-1" />
        </div>
        <div>
          <Label htmlFor={`b${num}-dob`}>Birth Date</Label>
          <Input id={`b${num}-dob`} type="date" className="mt-1" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={`b${num}-address`}>Address</Label>
          <Input id={`b${num}-address`} placeholder="Enter address" className="mt-1" />
        </div>
      </div>
    </div>
  );
}

export function StepBeneficiaries({ onNext, onBack }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Beneficiaries</h1>
        <p className="text-muted-foreground text-sm mt-1 mb-6">In case of member's incapacity or death.</p>
        <FormProgressTracker currentStep={1} />
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-4 pb-4">
        <BeneficiaryCard num={1} />
        <BeneficiaryCard num={2} />
        <BeneficiaryCard num={3} />
      </div>

      <div className="flex gap-3 mt-4">
        <Button variant="outline" size="xl" className="flex-1 rounded-full" onClick={onBack}>
          Back
        </Button>
        <Button variant="brand" size="xl" className="flex-1" onClick={onNext}>
          Submit Application
        </Button>
      </div>
    </div>
  );
}
