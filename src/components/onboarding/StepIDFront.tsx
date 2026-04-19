import { useState } from "react";
import { Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IDProgressTracker } from "./IDProgressTracker";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  onNext: (idType: string) => void;
}

export function StepIDFront({ onNext }: Props) {
  const [selectedId, setSelectedId] = useState<string>("");

  return (
    <div className="flex-1 flex flex-col w-full h-full">
      <div className="w-full text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Scan your Government ID</h1>
        <p className="mt-2 text-muted-foreground text-sm">
          Position the front of your valid government ID inside the frame
        </p>
      </div>

      <div className="w-full mt-6">
        <IDProgressTracker currentStep={1} />
      </div>

      <div className="w-full mt-6 max-w-[280px] mx-auto">
        <Select value={selectedId} onValueChange={setSelectedId}>
          <SelectTrigger>
            <SelectValue placeholder="Select ID Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Primary IDs</SelectLabel>
              <SelectItem value="sss_gsis">SSS/GSIS</SelectItem>
              <SelectItem value="drivers_license">Driver's License</SelectItem>
              <SelectItem value="prc_license">PRC License</SelectItem>
              <SelectItem value="passport">Passport</SelectItem>
              <SelectItem value="tin_id">TIN ID</SelectItem>
            </SelectGroup>
            <SelectGroup>
              <SelectLabel>Secondary IDs</SelectLabel>
              <SelectItem value="hdmf">HDMF (Pag-ibig)</SelectItem>
              <SelectItem value="philhealth">PhilHealth</SelectItem>
              <SelectItem value="senior_citizen">Senior Citizen</SelectItem>
              <SelectItem value="postal_id">Postal ID</SelectItem>
              <SelectItem value="school_id">School ID</SelectItem>
              <SelectItem value="employee_id">Employee's ID</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 flex items-center justify-center w-full mt-4">
        <div className="w-72 h-44 border-2 border-dashed border-brand rounded-2xl flex items-center justify-center">
          <Smartphone className="w-10 h-10 text-brand/40" />
        </div>
      </div>

      <div className="w-full mt-auto flex flex-col items-center gap-3">
        <Button variant="brand" size="xl" className="w-full" disabled={!selectedId} onClick={() => onNext(selectedId)}>
          Use Webcam
        </Button>
        <button 
          className="text-sm text-brand font-medium hover:underline disabled:opacity-50 disabled:hover:no-underline disabled:cursor-not-allowed" 
          disabled={!selectedId} 
          onClick={() => onNext(selectedId)}
        >
          or Upload a file from your computer
        </button>
      </div>
    </div>
  );
}
