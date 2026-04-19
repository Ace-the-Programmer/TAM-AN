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
import { FormProgressTracker } from "./FormProgressTracker";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

function AddressFields({ prefix }: { prefix: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <Label htmlFor={`${prefix}-building`}>Building / House No.</Label>
        <Input id={`${prefix}-building`} placeholder="Enter house no." className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor={`${prefix}-street`}>Street</Label>
        <Input id={`${prefix}-street`} placeholder="Enter street" className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor={`${prefix}-province`}>Province</Label>
        <Input id={`${prefix}-province`} placeholder="Enter province" className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor={`${prefix}-city`}>City / Municipality</Label>
        <Input id={`${prefix}-city`} placeholder="Enter city" className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor={`${prefix}-barangay`}>Barangay</Label>
        <Input id={`${prefix}-barangay`} placeholder="Enter barangay" className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor={`${prefix}-zip`}>Zip Code</Label>
        <Input id={`${prefix}-zip`} placeholder="Enter zip code" className="mt-1.5" />
      </div>
    </div>
  );
}

export function StepAddress({ onNext, onBack }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Present Address</h1>
        <p className="text-muted-foreground text-sm mt-1 mb-6">Enter your home and business address.</p>
        <FormProgressTracker currentStep={1} />
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-6 pb-4">
        <div>
          <h2 className="text-base font-semibold text-foreground mb-3">Home Address</h2>
          <AddressFields prefix="home" />
        </div>

        <div className="border-t border-border pt-5">
          <h2 className="text-base font-semibold text-foreground mb-3">Business Address</h2>
          <AddressFields prefix="business" />
        </div>

        <div className="border-t border-border pt-5">
          <Label htmlFor="education">Highest Educational Attainment</Label>
          <Select>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="popper" side="bottom">
              <SelectItem value="elementary">Elementary</SelectItem>
              <SelectItem value="high-school">High School</SelectItem>
              <SelectItem value="vocational">Vocational</SelectItem>
              <SelectItem value="college">College</SelectItem>
              <SelectItem value="post-graduate">Post Graduate</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <Button variant="outline" size="xl" className="flex-1 rounded-full" onClick={onBack}>
          Back
        </Button>
        <Button variant="brand" size="xl" className="flex-1" onClick={onNext}>
          Next
        </Button>
      </div>
    </div>
  );
}
