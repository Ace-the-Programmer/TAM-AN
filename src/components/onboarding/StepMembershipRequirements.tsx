import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Props {
  onNext: () => void;
}

const regularRequirements = [
  "Must be a resident of Banaue or nearby municipalities",
  "Must be at least 18 years old",
  "Must attend the Pre-Membership Education Seminar (PMES)",
  "Must pay the membership fee of ₱100.00",
  "Must subscribe a minimum of 50 shares (₱5,000.00)",
  "Must maintain a minimum savings deposit of ₱500.00",
  "Must submit 2 valid government-issued IDs",
  "Must submit a completed membership application form",
];

const associateRequirements = [
  "Must be at least 15 years old but below 18",
  "Must have a parent or guardian who is a regular member",
  "Must attend the Pre-Membership Education Seminar (PMES)",
  "Must pay the membership fee of ₱50.00",
  "Must subscribe a minimum of 10 shares (₱1,000.00)",
  "Must submit a valid school ID or birth certificate",
];

function RequirementList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
          <span className="text-sm text-foreground leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StepMembershipRequirements({ onNext }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Membership Requirements</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Review the requirements for your membership type.
        </p>
      </div>

      <div className="flex-1">
        <Tabs defaultValue="regular" className="w-full">
          <TabsList className="w-full grid grid-cols-2 mb-6">
            <TabsTrigger value="regular">Regular Member</TabsTrigger>
            <TabsTrigger value="associate">Associate Member</TabsTrigger>
          </TabsList>
          <TabsContent value="regular">
            <RequirementList items={regularRequirements} />
          </TabsContent>
          <TabsContent value="associate">
            <RequirementList items={associateRequirements} />
          </TabsContent>
        </Tabs>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-6" onClick={onNext}>
        I Understand, Continue
      </Button>
    </div>
  );
}
